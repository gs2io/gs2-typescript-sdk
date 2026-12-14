import IResult from '../../core/interface/IResult';
import * as Gs2SerialKey from '../model';
export default class ActivateSerialKeyResult implements IResult {
    private item;
    getItem(): Gs2SerialKey.SerialKey | null;
    setItem(item: Gs2SerialKey.SerialKey | null): this;
    withItem(item: Gs2SerialKey.SerialKey | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ActivateSerialKeyResult;
    toDict(): {
        [key: string]: any;
    };
}
