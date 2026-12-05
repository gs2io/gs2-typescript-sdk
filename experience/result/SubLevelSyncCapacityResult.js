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
var Gs2Experience = tslib_1.__importStar(require("../model"));
var SubLevelSyncCapacityResult = /** @class */ (function () {
    function SubLevelSyncCapacityResult() {
        this.item = null;
        this.experienceModel = null;
        this.revertAcquireActions = null;
    }
    SubLevelSyncCapacityResult.prototype.getItem = function () {
        return this.item;
    };
    SubLevelSyncCapacityResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    SubLevelSyncCapacityResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    SubLevelSyncCapacityResult.prototype.getExperienceModel = function () {
        return this.experienceModel;
    };
    SubLevelSyncCapacityResult.prototype.setExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    SubLevelSyncCapacityResult.prototype.withExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    SubLevelSyncCapacityResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    SubLevelSyncCapacityResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    SubLevelSyncCapacityResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    SubLevelSyncCapacityResult.fromDict = function (data) {
        return new SubLevelSyncCapacityResult()
            .withItem(Gs2Experience.LevelSync.fromDict(data["item"]))
            .withExperienceModel(Gs2Experience.ExperienceModel.fromDict(data["experienceModel"]))
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Experience.AcquireAction.fromDict(item);
            }) : null);
    };
    SubLevelSyncCapacityResult.prototype.toDict = function () {
        var _a, _b;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "experienceModel": (_b = this.getExperienceModel()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return SubLevelSyncCapacityResult;
}());
exports.default = SubLevelSyncCapacityResult;
//# sourceMappingURL=SubLevelSyncCapacityResult.js.map