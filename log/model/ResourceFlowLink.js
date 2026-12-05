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
var ResourceFlowLink = /** @class */ (function () {
    function ResourceFlowLink() {
        this.source = null;
        this.target = null;
        this.value = null;
        this.units = null;
        this.amount = null;
    }
    ResourceFlowLink.prototype.getSource = function () {
        return this.source;
    };
    ResourceFlowLink.prototype.setSource = function (source) {
        this.source = source;
        return this;
    };
    ResourceFlowLink.prototype.withSource = function (source) {
        this.source = source;
        return this;
    };
    ResourceFlowLink.prototype.getTarget = function () {
        return this.target;
    };
    ResourceFlowLink.prototype.setTarget = function (target) {
        this.target = target;
        return this;
    };
    ResourceFlowLink.prototype.withTarget = function (target) {
        this.target = target;
        return this;
    };
    ResourceFlowLink.prototype.getValue = function () {
        return this.value;
    };
    ResourceFlowLink.prototype.setValue = function (value) {
        this.value = value;
        return this;
    };
    ResourceFlowLink.prototype.withValue = function (value) {
        this.value = value;
        return this;
    };
    ResourceFlowLink.prototype.getUnits = function () {
        return this.units;
    };
    ResourceFlowLink.prototype.setUnits = function (units) {
        this.units = units;
        return this;
    };
    ResourceFlowLink.prototype.withUnits = function (units) {
        this.units = units;
        return this;
    };
    ResourceFlowLink.prototype.getAmount = function () {
        return this.amount;
    };
    ResourceFlowLink.prototype.setAmount = function (amount) {
        this.amount = amount;
        return this;
    };
    ResourceFlowLink.prototype.withAmount = function (amount) {
        this.amount = amount;
        return this;
    };
    ResourceFlowLink.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new ResourceFlowLink()
            .withSource(data["source"])
            .withTarget(data["target"])
            .withValue(data["value"])
            .withUnits(data["units"])
            .withAmount(data["amount"]);
    };
    ResourceFlowLink.prototype.toDict = function () {
        return {
            "source": this.getSource(),
            "target": this.getTarget(),
            "value": this.getValue(),
            "units": this.getUnits(),
            "amount": this.getAmount(),
        };
    };
    return ResourceFlowLink;
}());
exports.default = ResourceFlowLink;
//# sourceMappingURL=ResourceFlowLink.js.map