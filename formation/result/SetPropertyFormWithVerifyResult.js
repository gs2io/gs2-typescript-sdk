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
var Gs2Formation = tslib_1.__importStar(require("../model"));
var SetPropertyFormWithVerifyResult = /** @class */ (function () {
    function SetPropertyFormWithVerifyResult() {
        this.item = null;
        this.proeprtyFormModel = null;
    }
    SetPropertyFormWithVerifyResult.prototype.getItem = function () {
        return this.item;
    };
    SetPropertyFormWithVerifyResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    SetPropertyFormWithVerifyResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    SetPropertyFormWithVerifyResult.prototype.getProeprtyFormModel = function () {
        return this.proeprtyFormModel;
    };
    SetPropertyFormWithVerifyResult.prototype.setProeprtyFormModel = function (proeprtyFormModel) {
        this.proeprtyFormModel = proeprtyFormModel;
        return this;
    };
    SetPropertyFormWithVerifyResult.prototype.withProeprtyFormModel = function (proeprtyFormModel) {
        this.proeprtyFormModel = proeprtyFormModel;
        return this;
    };
    SetPropertyFormWithVerifyResult.fromDict = function (data) {
        return new SetPropertyFormWithVerifyResult()
            .withItem(Gs2Formation.PropertyForm.fromDict(data["item"]))
            .withProeprtyFormModel(Gs2Formation.PropertyFormModel.fromDict(data["proeprtyFormModel"]));
    };
    SetPropertyFormWithVerifyResult.prototype.toDict = function () {
        var _a, _b;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "proeprtyFormModel": (_b = this.getProeprtyFormModel()) === null || _b === void 0 ? void 0 : _b.toDict(),
        };
    };
    return SetPropertyFormWithVerifyResult;
}());
exports.default = SetPropertyFormWithVerifyResult;
//# sourceMappingURL=SetPropertyFormWithVerifyResult.js.map