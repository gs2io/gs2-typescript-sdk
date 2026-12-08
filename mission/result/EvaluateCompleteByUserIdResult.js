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
var EvaluateCompleteByUserIdResult = /** @class */ (function () {
    function EvaluateCompleteByUserIdResult() {
        this.item = null;
        this.newlyCompletedMissionTasks = null;
    }
    EvaluateCompleteByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    EvaluateCompleteByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    EvaluateCompleteByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    EvaluateCompleteByUserIdResult.prototype.getNewlyCompletedMissionTasks = function () {
        return this.newlyCompletedMissionTasks;
    };
    EvaluateCompleteByUserIdResult.prototype.setNewlyCompletedMissionTasks = function (newlyCompletedMissionTasks) {
        this.newlyCompletedMissionTasks = newlyCompletedMissionTasks;
        return this;
    };
    EvaluateCompleteByUserIdResult.prototype.withNewlyCompletedMissionTasks = function (newlyCompletedMissionTasks) {
        this.newlyCompletedMissionTasks = newlyCompletedMissionTasks;
        return this;
    };
    EvaluateCompleteByUserIdResult.fromDict = function (data) {
        return new EvaluateCompleteByUserIdResult()
            .withItem(Gs2Mission.Complete.fromDict(data["item"]))
            .withNewlyCompletedMissionTasks(data.newlyCompletedMissionTasks ?
            data.newlyCompletedMissionTasks.map(function (item) {
                return Gs2Mission.CompletedMissionTask.fromDict(item);
            }) : null);
    };
    EvaluateCompleteByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "newlyCompletedMissionTasks": this.getNewlyCompletedMissionTasks() ?
                this.getNewlyCompletedMissionTasks().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return EvaluateCompleteByUserIdResult;
}());
exports.default = EvaluateCompleteByUserIdResult;
//# sourceMappingURL=EvaluateCompleteByUserIdResult.js.map