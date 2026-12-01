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
var SetPropertyFormWithVerifyRequest = /** @class */ (function () {
    function SetPropertyFormWithVerifyRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.propertyFormModelName = null;
        this.propertyId = null;
        this.slots = null;
        this.duplicationAvoider = null;
    }
    SetPropertyFormWithVerifyRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetPropertyFormWithVerifyRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetPropertyFormWithVerifyRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SetPropertyFormWithVerifyRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    SetPropertyFormWithVerifyRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getPropertyFormModelName = function () {
        return this.propertyFormModelName;
    };
    SetPropertyFormWithVerifyRequest.prototype.setPropertyFormModelName = function (propertyFormModelName) {
        this.propertyFormModelName = propertyFormModelName;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withPropertyFormModelName = function (propertyFormModelName) {
        this.propertyFormModelName = propertyFormModelName;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getPropertyId = function () {
        return this.propertyId;
    };
    SetPropertyFormWithVerifyRequest.prototype.setPropertyId = function (propertyId) {
        this.propertyId = propertyId;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withPropertyId = function (propertyId) {
        this.propertyId = propertyId;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getSlots = function () {
        return this.slots;
    };
    SetPropertyFormWithVerifyRequest.prototype.setSlots = function (slots) {
        this.slots = slots;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withSlots = function (slots) {
        this.slots = slots;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SetPropertyFormWithVerifyRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetPropertyFormWithVerifyRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetPropertyFormWithVerifyRequest.fromDict = function (data) {
        return new SetPropertyFormWithVerifyRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withPropertyFormModelName(data["propertyFormModelName"])
            .withPropertyId(data["propertyId"])
            .withSlots(data.slots ?
            data.slots.map(function (item) {
                return Gs2Formation.Slot.fromDict(item);
            }) : null);
    };
    SetPropertyFormWithVerifyRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "propertyFormModelName": this.getPropertyFormModelName(),
            "propertyId": this.getPropertyId(),
            "slots": this.getSlots() ?
                this.getSlots().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return SetPropertyFormWithVerifyRequest;
}());
exports.default = SetPropertyFormWithVerifyRequest;
//# sourceMappingURL=SetPropertyFormWithVerifyRequest.js.map