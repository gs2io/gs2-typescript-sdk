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
var Gs2GlobalCounter = tslib_1.__importStar(require("../../globalCounter/model"));
var CounterReward = /** @class */ (function () {
    function CounterReward() {
        this.threshold = null;
        this.acquireActions = null;
        this.minimumContribution = null;
    }
    CounterReward.prototype.getThreshold = function () {
        return this.threshold;
    };
    CounterReward.prototype.setThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    CounterReward.prototype.withThreshold = function (threshold) {
        this.threshold = threshold;
        return this;
    };
    CounterReward.prototype.getAcquireActions = function () {
        return this.acquireActions;
    };
    CounterReward.prototype.setAcquireActions = function (acquireActions) {
        this.acquireActions = acquireActions;
        return this;
    };
    CounterReward.prototype.withAcquireActions = function (acquireActions) {
        this.acquireActions = acquireActions;
        return this;
    };
    CounterReward.prototype.getMinimumContribution = function () {
        return this.minimumContribution;
    };
    CounterReward.prototype.setMinimumContribution = function (minimumContribution) {
        this.minimumContribution = minimumContribution;
        return this;
    };
    CounterReward.prototype.withMinimumContribution = function (minimumContribution) {
        this.minimumContribution = minimumContribution;
        return this;
    };
    CounterReward.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new CounterReward()
            .withThreshold(data["threshold"])
            .withAcquireActions(data.acquireActions ?
            data.acquireActions.map(function (item) {
                return Gs2GlobalCounter.AcquireAction.fromDict(item);
            }) : null)
            .withMinimumContribution(data["minimumContribution"]);
    };
    CounterReward.prototype.toDict = function () {
        return {
            "threshold": this.getThreshold(),
            "acquireActions": this.getAcquireActions() ?
                this.getAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
            "minimumContribution": this.getMinimumContribution(),
        };
    };
    return CounterReward;
}());
exports.default = CounterReward;
//# sourceMappingURL=CounterReward.js.map