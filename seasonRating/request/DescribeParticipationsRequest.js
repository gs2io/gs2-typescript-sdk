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
var DescribeParticipationsRequest = /** @class */ (function () {
    function DescribeParticipationsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribeParticipationsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeParticipationsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeParticipationsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeParticipationsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeParticipationsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeParticipationsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeParticipationsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeParticipationsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeParticipationsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeParticipationsRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    DescribeParticipationsRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeParticipationsRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeParticipationsRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeParticipationsRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeParticipationsRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeParticipationsRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribeParticipationsRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeParticipationsRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeParticipationsRequest.fromDict = function (data) {
        return new DescribeParticipationsRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribeParticipationsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribeParticipationsRequest;
}());
exports.default = DescribeParticipationsRequest;
//# sourceMappingURL=DescribeParticipationsRequest.js.map