import { describe, it, expect, vi, should} from 'vitest'
import { handleHistory } from '../../../../src/components/Toolbar/history/HistoryHelper';
import { createEditorWithText } from '../../../test-helpers/lexicalTestHelper';
import { UNDO_COMMAND, REDO_COMMAND } from 'lexical'

// Test history command dispatching for undo, redo and invalid choices
describe('HandleHistory', () => {
    it.each([
        {scenario: 'undo', text: 'Undo', command: UNDO_COMMAND},
        {scenario: 'redo', text: 'Redo', command: REDO_COMMAND}
    ])('should correctly dispatch the $scenario command', ({text, command}) => {
        const editor = createEditorWithText("Hello World!");
        const spy = vi.spyOn(editor, 'dispatchCommand')
        handleHistory(editor, text);
        expect(spy).toHaveBeenCalledWith(command, undefined);
    })

    it('should break out of the function if given anything else other than undo/redo', () => {
        const editor = createEditorWithText("Hello World!");
        const spy = vi.spyOn(editor, 'dispatchCommand')
        handleHistory(editor, "hello");
        expect(spy).not.toHaveBeenCalled();
    })
}) 