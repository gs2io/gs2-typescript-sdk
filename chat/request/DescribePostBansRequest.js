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
var DescribePostBansRequest = /** @class */ (function () {
    function DescribePostBansRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribePostBansRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribePostBansRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribePostBansRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribePostBansRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribePostBansRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribePostBansRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribePostBansRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribePostBansRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribePostBansRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribePostBansRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    DescribePostBansRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribePostBansRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribePostBansRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribePostBansRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribePostBansRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribePostBansRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribePostBansRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribePostBansRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribePostBansRequest.fromDict = function (data) {
        return new DescribePostBansRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribePostBansRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribePostBansRequest;
}());
exports.default = DescribePostBansRequest;
//# sourceMappingURL=DescribePostBansRequest.js.map