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
var InvalidateIssueJobRequest = /** @class */ (function () {
    function InvalidateIssueJobRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.campaignModelName = null;
        this.issueJobName = null;
    }
    InvalidateIssueJobRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    InvalidateIssueJobRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    InvalidateIssueJobRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    InvalidateIssueJobRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    InvalidateIssueJobRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    InvalidateIssueJobRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    InvalidateIssueJobRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    InvalidateIssueJobRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    InvalidateIssueJobRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    InvalidateIssueJobRequest.prototype.getCampaignModelName = function () {
        return this.campaignModelName;
    };
    InvalidateIssueJobRequest.prototype.setCampaignModelName = function (campaignModelName) {
        this.campaignModelName = campaignModelName;
        return this;
    };
    InvalidateIssueJobRequest.prototype.withCampaignModelName = function (campaignModelName) {
        this.campaignModelName = campaignModelName;
        return this;
    };
    InvalidateIssueJobRequest.prototype.getIssueJobName = function () {
        return this.issueJobName;
    };
    InvalidateIssueJobRequest.prototype.setIssueJobName = function (issueJobName) {
        this.issueJobName = issueJobName;
        return this;
    };
    InvalidateIssueJobRequest.prototype.withIssueJobName = function (issueJobName) {
        this.issueJobName = issueJobName;
        return this;
    };
    InvalidateIssueJobRequest.fromDict = function (data) {
        return new InvalidateIssueJobRequest()
            .withNamespaceName(data["namespaceName"])
            .withCampaignModelName(data["campaignModelName"])
            .withIssueJobName(data["issueJobName"]);
    };
    InvalidateIssueJobRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "campaignModelName": this.getCampaignModelName(),
            "issueJobName": this.getIssueJobName(),
        };
    };
    return InvalidateIssueJobRequest;
}());
exports.default = InvalidateIssueJobRequest;
//# sourceMappingURL=InvalidateIssueJobRequest.js.map