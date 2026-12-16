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
var MasterDataEntry = /** @class */ (function () {
    function MasterDataEntry() {
        this.service = null;
        this.namespaceName = null;
        this.kind = null;
        this.payload = null;
    }
    MasterDataEntry.prototype.getService = function () {
        return this.service;
    };
    MasterDataEntry.prototype.setService = function (service) {
        this.service = service;
        return this;
    };
    MasterDataEntry.prototype.withService = function (service) {
        this.service = service;
        return this;
    };
    MasterDataEntry.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    MasterDataEntry.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MasterDataEntry.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MasterDataEntry.prototype.getKind = function () {
        return this.kind;
    };
    MasterDataEntry.prototype.setKind = function (kind) {
        this.kind = kind;
        return this;
    };
    MasterDataEntry.prototype.withKind = function (kind) {
        this.kind = kind;
        return this;
    };
    MasterDataEntry.prototype.getPayload = function () {
        return this.payload;
    };
    MasterDataEntry.prototype.setPayload = function (payload) {
        this.payload = payload;
        return this;
    };
    MasterDataEntry.prototype.withPayload = function (payload) {
        this.payload = payload;
        return this;
    };
    MasterDataEntry.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new MasterDataEntry()
            .withService(data["service"])
            .withNamespaceName(data["namespaceName"])
            .withKind(data["kind"])
            .withPayload(data["payload"]);
    };
    MasterDataEntry.prototype.toDict = function () {
        return {
            "service": this.getService(),
            "namespaceName": this.getNamespaceName(),
            "kind": this.getKind(),
            "payload": this.getPayload(),
        };
    };
    return MasterDataEntry;
}());
exports.default = MasterDataEntry;
//# sourceMappingURL=MasterDataEntry.js.map