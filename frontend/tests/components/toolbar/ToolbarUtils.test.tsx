import { describe, it, expect, vi} from 'vitest'
import { handleClick, executeCommand } from '../../../src/components/Toolbar/ToolbarUtils';
import * as selection from "@lexical/selection";
import {
    createEditor,
    $getRoot,
    $createParagraphNode,
    $createTextNode,
    type LexicalEditor,
    FORMAT_TEXT_COMMAND,
    $isElementNode,
    $isTextNode
} from 'lexical'

vi.mock("@lexical/selection", { spy: true });

// Helper function which creates an editor
function createEditorWithText(text: string): LexicalEditor {
    const editor = createEditor({
        namespace: 'ToolbarUtilsTestEditor',
        onError: (error) => {
            throw error
        }
        
    })

    editor.update(() => {
        const paragraph = $createParagraphNode();
        paragraph.append($createTextNode(text))

        $getRoot().append(paragraph)
    }, {discrete: true})

    return editor
}

// Test dropdown state handling when toolbar item is clicked
describe('handleClick', () => {
    it('should call setter with null when dropdown is already open', () => {
        const fakeSetter = vi.fn();
        const fakeStateMap = {
            test: { state: {} as HTMLElement, setter: fakeSetter }
        };
        const fakeEvent = {} as React.MouseEvent<HTMLElement>;

        handleClick(fakeEvent, 'test', fakeStateMap);

        expect(fakeSetter).toHaveBeenCalledWith(null);
    });

    it('should set the state to current target when dropdown is not open', () => {
        const fakeSetter = vi.fn();
        const fakeStateMap = {
            test: { state: null, setter: fakeSetter }
        };
        const fakeCurrentTarget = {} as HTMLElement
        const fakeEvent = {
            currentTarget: fakeCurrentTarget
        } as React.MouseEvent<HTMLElement>; 

        handleClick(fakeEvent, 'test', fakeStateMap);
        expect(fakeSetter).toHaveBeenCalledWith(fakeCurrentTarget);
    })
})

// Test toolbar formatting commands in Lexical editor
describe('executeCommand', () => {
    it('should not apply highlighting if no range can be found', async () => {
        const editor = createEditorWithText("");
        const styleObj = {
            payload : "highlight",
            command :  FORMAT_TEXT_COMMAND
        }

        executeCommand(editor, styleObj)
        await vi.waitFor(() => {
            expect(selection.$patchStyleText).not.toHaveBeenCalled();
        })
    })

    it('should apply colouring to valid selected text', async () => {
        const editor = createEditorWithText("Hello World, this is a test");
        const styleObj = {
            payload : "highlight",
            command :  FORMAT_TEXT_COMMAND
        }

        editor.update(() => {
            const paragraph = $getRoot().getFirstChild();
            if ($isElementNode(paragraph)) {
                const textNode = paragraph.getFirstChild();
                if ($isTextNode(textNode)) {
                    textNode.select(0, 5);
                }
            }
        }, { discrete: true });

        executeCommand(editor, styleObj)
        await vi.waitFor (() => {
            expect(selection.$patchStyleText).toHaveBeenCalledWith(
                expect.anything(),
                {"background-color": "#FFCF56"}
        )
        })
    })

    it('should apply valid formatting when given command and payload', async () => {
        const editor = createEditorWithText("Hello World, this is a test");
        const styleObj = {
            payload : "italic",
            command :  FORMAT_TEXT_COMMAND
        }
        const dispatchSpy = vi.spyOn(editor, "dispatchCommand");

        editor.update(() => {
            const paragraph = $getRoot().getFirstChild();
            if ($isElementNode(paragraph)) {
                const textNode = paragraph.getFirstChild();
                if ($isTextNode(textNode)) {
                    textNode.select(0, 5);
                }
            }
        }, { discrete: true });

        executeCommand(editor, styleObj)
        await vi.waitFor(() => {
            expect(dispatchSpy).toHaveBeenCalledWith(FORMAT_TEXT_COMMAND, "italic");
        })
    })
})