import { describe, it, expect, vi} from 'vitest'
import { handleClick, executeCommand } from '../../../src/components/Toolbar/ToolbarUtils';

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
