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
var DescribeContributionsRequest = /** @class */ (function () {
    function DescribeContributionsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.accessToken = null;
        this.counterName = null;
        this.pageToken = null;
        this.limit = null;
    }
    DescribeContributionsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeContributionsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeContributionsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeContributionsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeContributionsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeContributionsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeContributionsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeContributionsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeContributionsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeContributionsRequest.prototype.getAccessToken = function () {
        return this.accessToken;
    };
    DescribeContributionsRequest.prototype.setAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeContributionsRequest.prototype.withAccessToken = function (accessToken) {
        this.accessToken = accessToken;
        return this;
    };
    DescribeContributionsRequest.prototype.getCounterName = function () {
        return this.counterName;
    };
    DescribeContributionsRequest.prototype.setCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DescribeContributionsRequest.prototype.withCounterName = function (counterName) {
        this.counterName = counterName;
        return this;
    };
    DescribeContributionsRequest.prototype.getPageToken = function () {
        return this.pageToken;
    };
    DescribeContributionsRequest.prototype.setPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeContributionsRequest.prototype.withPageToken = function (pageToken) {
        this.pageToken = pageToken;
        return this;
    };
    DescribeContributionsRequest.prototype.getLimit = function () {
        return this.limit;
    };
    DescribeContributionsRequest.prototype.setLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeContributionsRequest.prototype.withLimit = function (limit) {
        this.limit = limit;
        return this;
    };
    DescribeContributionsRequest.fromDict = function (data) {
        return new DescribeContributionsRequest()
            .withNamespaceName(data["namespaceName"])
            .withAccessToken(data["accessToken"])
            .withCounterName(data["counterName"])
            .withPageToken(data["pageToken"])
            .withLimit(data["limit"]);
    };
    DescribeContributionsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "accessToken": this.getAccessToken(),
            "counterName": this.getCounterName(),
            "pageToken": this.getPageToken(),
            "limit": this.getLimit(),
        };
    };
    return DescribeContributionsRequest;
}());
exports.default = DescribeContributionsRequest;
//# sourceMappingURL=DescribeContributionsRequest.js.map