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
var DescribeRankingResetsRequest = /** @class */ (function () {
    function DescribeRankingResetsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribeRankingResetsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeRankingResetsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeRankingResetsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeRankingResetsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeRankingResetsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeRankingResetsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeRankingResetsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeRankingResetsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeRankingResetsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeRankingResetsRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeRankingResetsRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeRankingResetsRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeRankingResetsRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribeRankingResetsRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeRankingResetsRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeRankingResetsRequest.fromDict = function (data) {
        return new DescribeRankingResetsRequest()
            .withNamespaceName(data["namespaceName"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribeRankingResetsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribeRankingResetsRequest;
}());
exports.default = DescribeRankingResetsRequest;
//# sourceMappingURL=DescribeRankingResetsRequest.js.map