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
var Gs2Mission = tslib_1.__importStar(require("../model"));
var DecreaseCounterResult = /** @class */ (function () {
    function DecreaseCounterResult() {
        this.item = null;
        this.changedCompletes = null;
        this.newlyCompletedMissionTasks = null;
        this.revertAcquireActions = null;
    }
    DecreaseCounterResult.prototype.getItem = function () {
        return this.item;
    };
    DecreaseCounterResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    DecreaseCounterResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    DecreaseCounterResult.prototype.getChangedCompletes = function () {
        return this.changedCompletes;
    };
    DecreaseCounterResult.prototype.setChangedCompletes = function (changedCompletes) {
        this.changedCompletes = changedCompletes;
        return this;
    };
    DecreaseCounterResult.prototype.withChangedCompletes = function (changedCompletes) {
        this.changedCompletes = changedCompletes;
        return this;
    };
    DecreaseCounterResult.prototype.getNewlyCompletedMissionTasks = function () {
        return this.newlyCompletedMissionTasks;
    };
    DecreaseCounterResult.prototype.setNewlyCompletedMissionTasks = function (newlyCompletedMissionTasks) {
        this.newlyCompletedMissionTasks = newlyCompletedMissionTasks;
        return this;
    };
    DecreaseCounterResult.prototype.withNewlyCompletedMissionTasks = function (newlyCompletedMissionTasks) {
        this.newlyCompletedMissionTasks = newlyCompletedMissionTasks;
        return this;
    };
    DecreaseCounterResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    DecreaseCounterResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DecreaseCounterResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    DecreaseCounterResult.fromDict = function (data) {
        return new DecreaseCounterResult()
            .withItem(Gs2Mission.Counter.fromDict(data["item"]))
            .withChangedCompletes(data.changedCompletes ?
            data.changedCompletes.map(function (item) {
                return Gs2Mission.Complete.fromDict(item);
            }) : null)
            .withNewlyCompletedMissionTasks(data.newlyCompletedMissionTasks ?
            data.newlyCompletedMissionTasks.map(function (item) {
                return Gs2Mission.CompletedMissionTask.fromDict(item);
            }) : null)
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Mission.AcquireAction.fromDict(item);
            }) : null);
    };
    DecreaseCounterResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "changedCompletes": this.getChangedCompletes() ?
                this.getChangedCompletes().map(function (item) {
                    return item.toDict();
                }) : null,
            "newlyCompletedMissionTasks": this.getNewlyCompletedMissionTasks() ?
                this.getNewlyCompletedMissionTasks().map(function (item) {
                    return item.toDict();
                }) : null,
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return DecreaseCounterResult;
}());
exports.default = DecreaseCounterResult;
//# sourceMappingURL=DecreaseCounterResult.js.map