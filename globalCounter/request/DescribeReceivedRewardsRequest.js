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
var DescribeReceivedRewardsRequest = /** @class */ (function () {
    function DescribeReceivedRewardsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.counterName = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribeReceivedRewardsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeReceivedRewardsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeReceivedRewardsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeReceivedRewardsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    DescribeReceivedRewardsRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    DescribeReceivedRewardsRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeReceivedRewardsRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribeReceivedRewardsRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeReceivedRewardsRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeReceivedRewardsRequest.fromDict = function (data) {
        return new DescribeReceivedRewardsRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withCounterName(data["counterName"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribeReceivedRewardsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "counterName": this.getCounterName(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribeReceivedRewardsRequest;
}());
exports.default = DescribeReceivedRewardsRequest;
//# sourceMappingURL=DescribeReceivedRewardsRequest.js.map