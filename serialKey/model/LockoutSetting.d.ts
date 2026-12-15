import IModel from '../../core/interface/IModel';
export default class LockoutSetting implements IModel {
    private maxFailedAttempts;
    private countingPeriodMinutes;
    private lockoutMinutes;
    getMaxFailedAttempts(): number | null;
    setMaxFailedAttempts(maxFailedAttempts: number | null): this;
    withMaxFailedAttempts(maxFailedAttempts: number | null): this;
    getCountingPeriodMinutes(): number | null;
    setCountingPeriodMinutes(countingPeriodMinutes: number | null): this;
    withCountingPeriodMinutes(countingPeriodMinutes: number | null): this;
    getLockoutMinutes(): number | null;
    setLockoutMinutes(lockoutMinutes: number | null): this;
    withLockoutMinutes(lockoutMinutes: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): LockoutSetting | null;
    toDict(): {
        [key: string]: any;
    };
}
