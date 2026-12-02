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
var GetLevelSyncByUserIdResult = /** @class */ (function () {
    function GetLevelSyncByUserIdResult() {
        this.item = null;
        this.experienceModel = null;
    }
    GetLevelSyncByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    GetLevelSyncByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    GetLevelSyncByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    GetLevelSyncByUserIdResult.prototype.getExperienceModel = function () {
        return this.experienceModel;
    };
    GetLevelSyncByUserIdResult.prototype.setExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    GetLevelSyncByUserIdResult.prototype.withExperienceModel = function (experienceModel) {
        this.experienceModel = experienceModel;
        return this;
    };
    GetLevelSyncByUserIdResult.fromDict = function (data) {
        return new GetLevelSyncByUserIdResult()
            .withItem(Gs2Experience.LevelSync.fromDict(data["item"]))
            .withExperienceModel(Gs2Experience.ExperienceModel.fromDict(data["experienceModel"]));
    };
    GetLevelSyncByUserIdResult.prototype.toDict = function () {
        var _a, _b;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "experienceModel": (_b = this.getExperienceModel()) === null || _b === void 0 ? void 0 : _b.toDict(),
        };
    };
    return GetLevelSyncByUserIdResult;
}());
exports.default = GetLevelSyncByUserIdResult;
//# sourceMappingURL=GetLevelSyncByUserIdResult.js.map