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
var SetFormWithVerifyRequest = /** @class */ (function () {
    function SetFormWithVerifyRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.moldModelName = null;
        this.index = null;
        this.slots = null;
        this.duplicationAvoider = null;
    }
    SetFormWithVerifyRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetFormWithVerifyRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetFormWithVerifyRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    SetFormWithVerifyRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    SetFormWithVerifyRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getMoldModelName = function () {
        return this.moldModelName;
    };
    SetFormWithVerifyRequest.prototype.setMoldModelName = function (moldModelName) {
        this.moldModelName = moldModelName;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withMoldModelName = function (moldModelName) {
        this.moldModelName = moldModelName;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getIndex = function () {
        return this.index;
    };
    SetFormWithVerifyRequest.prototype.setIndex = function (index) {
        this.index = index;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withIndex = function (index) {
        this.index = index;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getSlots = function () {
        return this.slots;
    };
    SetFormWithVerifyRequest.prototype.setSlots = function (slots) {
        this.slots = slots;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withSlots = function (slots) {
        this.slots = slots;
        return this;
    };
    SetFormWithVerifyRequest.prototype.getDuplicationAvoider = function () {
        return this.duplicationAvoider;
    };
    SetFormWithVerifyRequest.prototype.setDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetFormWithVerifyRequest.prototype.withDuplicationAvoider = function (duplicationAvoider) {
        this.duplicationAvoider = duplicationAvoider;
        return this;
    };
    SetFormWithVerifyRequest.fromDict = function (data) {
        return new SetFormWithVerifyRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withMoldModelName(data["moldModelName"])
            .withIndex(data["index"])
            .withSlots(data.slots ?
            data.slots.map(function (item) {
                return Gs2Formation.Slot.fromDict(item);
            }) : null);
    };
    SetFormWithVerifyRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "moldModelName": this.getMoldModelName(),
            "index": this.getIndex(),
            "slots": this.getSlots() ?
                this.getSlots().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return SetFormWithVerifyRequest;
}());
exports.default = SetFormWithVerifyRequest;
//# sourceMappingURL=SetFormWithVerifyRequest.js.map