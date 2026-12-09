import {
    createEditor,
    $getRoot,
    $createParagraphNode,
    $createTextNode,
    type LexicalEditor,
    type EditorState,
    $isElementNode,
    $isTextNode
} from 'lexical'

// Helper function which creates an editor state 
export function createEditorStateWithText(text: string): EditorState {
    const editor = createEditor({
        namespace: 'PraxisLexicalTestEditor',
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
export function createEditorWithText(text: string): LexicalEditor {
    const editor = createEditor({
        namespace: 'PraxisLexicalTestEditor',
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

// Helper function providing valid selection 
export function selectValidRange(editor: LexicalEditor, startPoint: number, endPoint: number) {
    editor.update(() => {
        const paragraph = $getRoot().getFirstChild();
        if ($isElementNode(paragraph)) {
            const textNode = paragraph.getFirstChild();
            if ($isTextNode(textNode)) {
                textNode.select(startPoint, endPoint);
            }
        }
    }, { discrete: true });
}