import { describe, it, expect } from 'vitest'
import { extractPlainTextFromJSON, getWordCountFromState, editorToJSON, editorStateToJSON } from '../../src/notes/NoteUtils';
import {
    createEditor,
    $getRoot,
    $createParagraphNode,
    $createTextNode,
    type EditorState,
    type LexicalEditor
} from 'lexical'

// Helper function which creates an editor state 
function createEditorStateWithText(text: string): EditorState {
    const editor = createEditor({
        namespace: 'WordCountTest',
        onError: (error) => {
            throw error
        }
    })

    editor.update(() => {
        const paragraph = $createParagraphNode();
        paragraph.append($createTextNode(text))

        $getRoot().append(paragraph)
    }, {discrete: true})

    return editor.getEditorState()
}

// Helper function which creates an editor
function createEditorWithText(text: string): LexicalEditor {
    const editor = createEditor({
        namespace: 'SerialisationTestEditor',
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

// Test to check whether the function extracts plain text from JSON
describe('extractPlainTextFromJSON', () => {

    it('should return an empty string when input is null', () => {
        expect(extractPlainTextFromJSON(null)).toBe('');
    });

    it('should return an empty string when input is undefined', () => {
        expect(extractPlainTextFromJSON(undefined)).toBe('');
    });

    it('should return an empty string when input is empty', () => {
        expect(extractPlainTextFromJSON('')).toBe('');
    });
    
    it('should return an empty string when given invalid JSON', () => {
        expect(extractPlainTextFromJSON('{not valid JSON')).toBe('');
    });

    it('should extract plain text from valid Lexical JSON', () => {
        const jsonState = JSON.stringify({
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                style: '',
                                text: 'This is a test',
                                type: 'text',
                                version: 1
                            }
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1
                    }
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1
            }
        });

        expect(extractPlainTextFromJSON(jsonState)).toBe('This is a test');
    });

    it('should extract plain text from multiple formatted text nodes', () => {
        const jsonState = JSON.stringify({
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                style: '',
                                text: 'Hello ',
                                type: 'text',
                                version: 1
                            },
                            {
                                detail: 0,
                                format: 1,
                                mode: 'normal',
                                style: '',
                                text: 'world',
                                type: 'text',
                                version: 1
                            }
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1
                    }
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1
            }
        });

        expect(extractPlainTextFromJSON(jsonState)).toBe('Hello world');
    });

});

// Test to check if word count is successfully calculated from a lexical editor state
describe('getWordCountFromState', () => {
    it.each([
        { scenario: 'empty text', text: '', expected: 0},
        { scenario: 'whitespaces only', text: '   ', expected: 0},
        { scenario: 'a single word', text: 'Hello', expected: 1},
        { scenario: 'multiple words', text: 'Hello World', expected: 2},
        { scenario: 'multiple whitespaces', text: 'Hello     World', expected:2},
        { scenario: 'leading and/or trailing whitespaces', text: ' Hello World   ', expected:2},
        { scenario: 'newline between words', text: 'Hello\nWorld', expected:2}
    ])('should correctly handle $scenario', ({text, expected}) => {
        const editorState = createEditorStateWithText(text)
        expect(getWordCountFromState(editorState)).toBe(expected)
    })
})

// Test to check if editor is correctly made into JSON
describe('editorToJSON', () => {
    it('should return valid JSON string for an editor containing text', () => {
        const editor = createEditorWithText("Hello World")
        const result = editorToJSON(editor)
        expect(() => JSON.parse(result)).not.toThrow()

        const parsed = JSON.parse(result);
        expect(parsed.root.children[0].children[0].text).toBe("Hello World");
        
    })

        it('should return valid JSON string for an editor NOT containing text', () => {
        const editor = createEditorWithText("")
        const result = editorToJSON(editor)
        expect(() => JSON.parse(result)).not.toThrow()
    })
})

// Test to check if editor state is correctly made into JSON
describe('editorStateToJSON', () => {
    it('should return valid JSON string for an editor state containing text', () => {
        const editorState = createEditorStateWithText("Hello World")
        const result = editorStateToJSON(editorState)
        expect(() => JSON.parse(result)).not.toThrow()

        const parsed = JSON.parse(result);
        expect(parsed.root.children[0].children[0].text).toBe("Hello World");
    })

        it('should return valid JSON string for an editor state NOT containing text', () => {
        const editorState = createEditorStateWithText("")
        const result = editorStateToJSON(editorState)
        expect(() => JSON.parse(result)).not.toThrow()
    })
})