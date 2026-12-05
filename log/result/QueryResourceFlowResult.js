"use strict";
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the "License").
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the "license" file accompanying this file. This file is distributed
on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = require("tslib");
var Gs2Log = tslib_1.__importStar(require("../model"));
var QueryResourceFlowResult = /** @class */ (function () {
    function QueryResourceFlowResult() {
        this.nodes = null;
        this.links = null;
        this.triggers = null;
        this.acquired = null;
        this.consumed = null;
        this.units = null;
    }
    QueryResourceFlowResult.prototype.getNodes = function () {
        return this.nodes;
    };
    QueryResourceFlowResult.prototype.setNodes = function (nodes) {
        this.nodes = nodes;
        return this;
    };
    QueryResourceFlowResult.prototype.withNodes = function (nodes) {
        this.nodes = nodes;
        return this;
    };
    QueryResourceFlowResult.prototype.getLinks = function () {
        return this.links;
    };
    QueryResourceFlowResult.prototype.setLinks = function (links) {
        this.links = links;
        return this;
    };
    QueryResourceFlowResult.prototype.withLinks = function (links) {
        this.links = links;
        return this;
    };
    QueryResourceFlowResult.prototype.getTriggers = function () {
        return this.triggers;
    };
    QueryResourceFlowResult.prototype.setTriggers = function (triggers) {
        this.triggers = triggers;
        return this;
    };
    QueryResourceFlowResult.prototype.withTriggers = function (triggers) {
        this.triggers = triggers;
        return this;
    };
    QueryResourceFlowResult.prototype.getAcquired = function () {
        return this.acquired;
    };
    QueryResourceFlowResult.prototype.setAcquired = function (acquired) {
        this.acquired = acquired;
        return this;
    };
    QueryResourceFlowResult.prototype.withAcquired = function (acquired) {
        this.acquired = acquired;
        return this;
    };
    QueryResourceFlowResult.prototype.getConsumed = function () {
        return this.consumed;
    };
    QueryResourceFlowResult.prototype.setConsumed = function (consumed) {
        this.consumed = consumed;
        return this;
    };
    QueryResourceFlowResult.prototype.withConsumed = function (consumed) {
        this.consumed = consumed;
        return this;
    };
    QueryResourceFlowResult.prototype.getUnits = function () {
        return this.units;
    };
    QueryResourceFlowResult.prototype.setUnits = function (units) {
        this.units = units;
        return this;
    };
    QueryResourceFlowResult.prototype.withUnits = function (units) {
        this.units = units;
        return this;
    };
    QueryResourceFlowResult.fromDict = function (data) {
        return new QueryResourceFlowResult()
            .withNodes(data.nodes ?
            data.nodes.map(function (item) {
                return Gs2Log.ResourceFlowNode.fromDict(item);
            }) : null)
            .withLinks(data.links ?
            data.links.map(function (item) {
                return Gs2Log.ResourceFlowLink.fromDict(item);
            }) : null)
            .withTriggers(data.triggers ?
            data.triggers.map(function (item) {
                return Gs2Log.ResourceFlowTrigger.fromDict(item);
            }) : null)
            .withAcquired(data["acquired"])
            .withConsumed(data["consumed"])
            .withUnits(data["units"]);
    };
    QueryResourceFlowResult.prototype.toDict = function () {
        return {
            "nodes": this.getNodes() ?
                this.getNodes().map(function (item) {
                    return item.toDict();
                }) : null,
            "links": this.getLinks() ?
                this.getLinks().map(function (item) {
                    return item.toDict();
                }) : null,
            "triggers": this.getTriggers() ?
                this.getTriggers().map(function (item) {
                    return item.toDict();
                }) : null,
            "acquired": this.getAcquired(),
            "consumed": this.getConsumed(),
            "units": this.getUnits(),
        };
    };
    return QueryResourceFlowResult;
}());
exports.default = QueryResourceFlowResult;
//# sourceMappingURL=QueryResourceFlowResult.js.map