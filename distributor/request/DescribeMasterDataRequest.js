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
var Gs2Distributor = tslib_1.__importStar(require("../model"));
var DescribeMasterDataRequest = /** @class */ (function () {
    function DescribeMasterDataRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.targets = null;
        this.pageToken = null;
    }
    DescribeMasterDataRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeMasterDataRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeMasterDataRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeMasterDataRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeMasterDataRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeMasterDataRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeMasterDataRequest.prototype.getTargets = function () {
        return this.targets;
    };
    DescribeMasterDataRequest.prototype.setTargets = function (targets) {
        this.targets = targets;
        return this;
    };
    DescribeMasterDataRequest.prototype.withTargets = function (targets) {
        this.targets = targets;
        return this;
    };
    DescribeMasterDataRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeMasterDataRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeMasterDataRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeMasterDataRequest.fromDict = function (data) {
        return new DescribeMasterDataRequest()
            .withTargets(data.targets ?
            data.targets.map(function (item) {
                return Gs2Distributor.MasterDataTarget.fromDict(item);
            }) : null)
            .withPageToken(data["pageToken"]);
    };
    DescribeMasterDataRequest.prototype.toDict = function () {
        return {
            "targets": this.getTargets() ?
                this.getTargets().map(function (item) {
                    return item.toDict();
                }) : null,
            "pageToken": this.getPageToken(),
        };
    };
    return DescribeMasterDataRequest;
}());
exports.default = DescribeMasterDataRequest;
//# sourceMappingURL=DescribeMasterDataRequest.js.map