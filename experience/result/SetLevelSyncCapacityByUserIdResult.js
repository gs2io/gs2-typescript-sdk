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
var SetLevelSyncCapacityByUserIdResult = /** @class */ (function () {
    function SetLevelSyncCapacityByUserIdResult() {
        this.item = null;
        this.old = null;
        this.experienceModel = null;
    }
    SetLevelSyncCapacityByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.getOld = function () {
        return this.old;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.setOld = function (old) {
        this.old = old;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.withOld = function (old) {
        this.old = old;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.getExperienceModel = function () {
        return this.experienceModel;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.setExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.prototype.withExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    SetLevelSyncCapacityByUserIdResult.fromDict = function (data) {
        return new SetLevelSyncCapacityByUserIdResult()
            .withItem(Gs2Experience.LevelSync.fromDict(data["item"]))
            .withOld(Gs2Experience.LevelSync.fromDict(data["old"]))
            .withExperienceModel(Gs2Experience.ExperienceModel.fromDict(data["experienceModel"]));
    };
    SetLevelSyncCapacityByUserIdResult.prototype.toDict = function () {
        var _a, _b, _c;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "old": (_b = this.getOld()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "experienceModel": (_c = this.getExperienceModel()) === null || _c === void 0 ? void 0 : _c.toDict(),
        };
    };
    return SetLevelSyncCapacityByUserIdResult;
}());
exports.default = SetLevelSyncCapacityByUserIdResult;
//# sourceMappingURL=SetLevelSyncCapacityByUserIdResult.js.map