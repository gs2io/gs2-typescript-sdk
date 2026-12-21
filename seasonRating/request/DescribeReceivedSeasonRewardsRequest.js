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
var DescribeReceivedSeasonRewardsRequest = /** @class */ (function () {
    function DescribeReceivedSeasonRewardsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribeReceivedSeasonRewardsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeReceivedSeasonRewardsRequest.fromDict = function (data) {
        return new DescribeReceivedSeasonRewardsRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribeReceivedSeasonRewardsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribeReceivedSeasonRewardsRequest;
}());
exports.default = DescribeReceivedSeasonRewardsRequest;
//# sourceMappingURL=DescribeReceivedSeasonRewardsRequest.js.map