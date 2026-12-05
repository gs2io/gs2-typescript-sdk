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
var DescribeResourceFlowPivotsRequest = /** @class */ (function () {
    function DescribeResourceFlowPivotsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.begin = null;
        this.end = null;
    }
    DescribeResourceFlowPivotsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeResourceFlowPivotsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeResourceFlowPivotsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeResourceFlowPivotsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.getBegin = function () {
        return this.begin;
    };
    DescribeResourceFlowPivotsRequest.prototype.setBegin = function (begin) {
        this.begin = begin;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.withBegin = function (begin) {
        this.begin = begin;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.getEnd = function () {
        return this.end;
    };
    DescribeResourceFlowPivotsRequest.prototype.setEnd = function (end) {
        this.end = end;
        return this;
    };
    DescribeResourceFlowPivotsRequest.prototype.withEnd = function (end) {
        this.end = end;
        return this;
    };
    DescribeResourceFlowPivotsRequest.fromDict = function (data) {
        return new DescribeResourceFlowPivotsRequest()
            .withNamespaceName(data["namespaceName"])
            .withBegin(data["begin"])
            .withEnd(data["end"]);
    };
    DescribeResourceFlowPivotsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "begin": this.getBegin(),
            "end": this.getEnd(),
        };
    };
    return DescribeResourceFlowPivotsRequest;
}());
exports.default = DescribeResourceFlowPivotsRequest;
//# sourceMappingURL=DescribeResourceFlowPivotsRequest.js.map