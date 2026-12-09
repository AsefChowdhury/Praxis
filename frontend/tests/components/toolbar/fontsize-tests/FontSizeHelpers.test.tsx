import { describe, it, expect, vi, beforeEach} from 'vitest'
import { adjustFontSize } from '../../../../src/components/Toolbar/fontsize/FontsizeHelpers';
import { createEditorWithText, selectValidRange } from '../../../test-helpers/lexicalTestHelper';
import * as selection from "@lexical/selection";

vi.mock("@lexical/selection", { spy: true });

// Test font size formatting with valid and invalid sizes and selections
describe('adjustFontSize', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    })

    it.each([
        {scenario: 'minimum', fontSize: 7},
        {scenario: 'mamximum', fontSize: 88}
    ])('should reject any number outside of $scenario font size range', ({fontSize}) => {
        const editor = createEditorWithText("Hello world, this is a test");
        
        adjustFontSize(editor, fontSize);
        expect(selection.$patchStyleText).not.toHaveBeenCalled()
    })

    it('should not apply styling if valid selection range not given', () => {
        const editor = createEditorWithText("Hello world, this is a test");
        const fontSize = 12;
        
        adjustFontSize(editor, fontSize);
        expect(selection.$patchStyleText).not.toHaveBeenCalled()
    })

    it.each([
        {fontSize: 8, startPoint: 0, endPoint: 5},
        {fontSize: 72, startPoint: 4, endPoint: 15},
        {fontSize: 16, startPoint: 0, endPoint: 27}
    ])('should apply new font style if given valid range AND size', ({fontSize, startPoint, endPoint}) => {
        const editor = createEditorWithText("Hello world, this is a test");
        selectValidRange(editor, startPoint, endPoint);

        adjustFontSize(editor, fontSize)
        expect(selection.$patchStyleText).toHaveBeenCalledWith(
            expect.anything(),
            {"font-size": `${fontSize*1.333}px`}
        )
    })
})