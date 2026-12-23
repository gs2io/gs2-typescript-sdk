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
var StackParameter = /** @class */ (function () {
    function StackParameter() {
        this.name = null;
        this.value = null;
        this.usePreviousValue = null;
    }
    StackParameter.prototype.getName = function () {
        return this.name;
    };
    StackParameter.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    StackParameter.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    StackParameter.prototype.getValue = function () {
        return this.value;
    };
    StackParameter.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    StackParameter.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    StackParameter.prototype.getUsePreviousValue = function () {
        return this.usePreviousValue;
    };
    StackParameter.prototype.setUsePreviousValue = function (usePreviousValue) {
        this.usePreviousValue = usePreviousValue;
        return this;
    };
    StackParameter.prototype.withUsePreviousValue = function (usePreviousValue) {
        this.usePreviousValue = usePreviousValue;
        return this;
    };
    StackParameter.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new StackParameter()
            .withName(data["name"])
            .withValue(data["value"])
            .withUsePreviousValue(data["usePreviousValue"]);
    };
    StackParameter.prototype.toDict = function () {
        return {
            "name": this.getName(),
            "value": this.getValue(),
            "usePreviousValue": this.getUsePreviousValue(),
        };
    };
    return StackParameter;
}());
exports.default = StackParameter;
//# sourceMappingURL=StackParameter.js.map