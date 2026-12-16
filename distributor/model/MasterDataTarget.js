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
var MasterDataTarget = /** @class */ (function () {
    function MasterDataTarget() {
        this.service = null;
        this.namespaceName = null;
    }
    MasterDataTarget.prototype.getService = function () {
        return this.service;
    };
    MasterDataTarget.prototype.setService = function (service) {
        this.service = service;
        return this;
    };
    MasterDataTarget.prototype.withService = function (service) {
        this.service = service;
        return this;
    };
    MasterDataTarget.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    MasterDataTarget.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MasterDataTarget.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    MasterDataTarget.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new MasterDataTarget()
            .withService(data["service"])
            .withNamespaceName(data["namespaceName"]);
    };
    MasterDataTarget.prototype.toDict = function () {
        return {
            "service": this.getService(),
            "namespaceName": this.getNamespaceName(),
        };
    };
    return MasterDataTarget;
}());
exports.default = MasterDataTarget;
//# sourceMappingURL=MasterDataTarget.js.map