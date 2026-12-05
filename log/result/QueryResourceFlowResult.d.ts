import IResult from '../../core/interface/IResult';
import * as Gs2Log from '../model';
export default class QueryResourceFlowResult implements IResult {
    private nodes;
    private links;
    private triggers;
    private acquired;
    private consumed;
    private units;
    getNodes(): Gs2Log.ResourceFlowNode[] | null;
    setNodes(nodes: Gs2Log.ResourceFlowNode[] | null): this;
    withNodes(nodes: Gs2Log.ResourceFlowNode[] | null): this;
    getLinks(): Gs2Log.ResourceFlowLink[] | null;
    setLinks(links: Gs2Log.ResourceFlowLink[] | null): this;
    withLinks(links: Gs2Log.ResourceFlowLink[] | null): this;
    getTriggers(): Gs2Log.ResourceFlowTrigger[] | null;
    setTriggers(triggers: Gs2Log.ResourceFlowTrigger[] | null): this;
    withTriggers(triggers: Gs2Log.ResourceFlowTrigger[] | null): this;
    getAcquired(): number | null;
    setAcquired(acquired: number | null): this;
    withAcquired(acquired: number | null): this;
    getConsumed(): number | null;
    setConsumed(consumed: number | null): this;
    withConsumed(consumed: number | null): this;
    getUnits(): number | null;
    setUnits(units: number | null): this;
    withUnits(units: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): QueryResourceFlowResult;
    toDict(): {
        [key: string]: any;
    };
}
