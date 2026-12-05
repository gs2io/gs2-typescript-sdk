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
var QueryResourceFlowRequest = /** @class */ (function () {
    function QueryResourceFlowRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.begin = null;
        this.end = null;
        this.pivotType = null;
        this.pivotKey = null;
        this.maxNodesPerColumn = null;
    }
    QueryResourceFlowRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    QueryResourceFlowRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    QueryResourceFlowRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    QueryResourceFlowRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    QueryResourceFlowRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    QueryResourceFlowRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    QueryResourceFlowRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    QueryResourceFlowRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    QueryResourceFlowRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    QueryResourceFlowRequest.prototype.getBegin = function () {
        return this.begin;
    };
    QueryResourceFlowRequest.prototype.setBegin = function (begin) {
        this.begin = begin;
        return this;
    };
    QueryResourceFlowRequest.prototype.withBegin = function (begin) {
        this.begin = begin;
        return this;
    };
    QueryResourceFlowRequest.prototype.getEnd = function () {
        return this.end;
    };
    QueryResourceFlowRequest.prototype.setEnd = function (end) {
        this.end = end;
        return this;
    };
    QueryResourceFlowRequest.prototype.withEnd = function (end) {
        this.end = end;
        return this;
    };
    QueryResourceFlowRequest.prototype.getPivotType = function () {
        return this.pivotType;
    };
    QueryResourceFlowRequest.prototype.setPivotType = function (pivotType) {
        this.pivotType = pivotType;
        return this;
    };
    QueryResourceFlowRequest.prototype.withPivotType = function (pivotType) {
        this.pivotType = pivotType;
        return this;
    };
    QueryResourceFlowRequest.prototype.getPivotKey = function () {
        return this.pivotKey;
    };
    QueryResourceFlowRequest.prototype.setPivotKey = function (pivotKey) {
        this.pivotKey = pivotKey;
        return this;
    };
    QueryResourceFlowRequest.prototype.withPivotKey = function (pivotKey) {
        this.pivotKey = pivotKey;
        return this;
    };
    QueryResourceFlowRequest.prototype.getMaxNodesPerColumn = function () {
        return this.maxNodesPerColumn;
    };
    QueryResourceFlowRequest.prototype.setMaxNodesPerColumn = function (maxNodesPerColumn) {
        this.maxNodesPerColumn = maxNodesPerColumn;
        return this;
    };
    QueryResourceFlowRequest.prototype.withMaxNodesPerColumn = function (maxNodesPerColumn) {
        this.maxNodesPerColumn = maxNodesPerColumn;
        return this;
    };
    QueryResourceFlowRequest.fromDict = function (data) {
        return new QueryResourceFlowRequest()
            .withNamespaceName(data["namespaceName"])
            .withBegin(data["begin"])
            .withEnd(data["end"])
            .withPivotType(data["pivotType"])
            .withPivotKey(data["pivotKey"])
            .withMaxNodesPerColumn(data["maxNodesPerColumn"]);
    };
    QueryResourceFlowRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "begin": this.getBegin(),
            "end": this.getEnd(),
            "pivotType": this.getPivotType(),
            "pivotKey": this.getPivotKey(),
            "maxNodesPerColumn": this.getMaxNodesPerColumn(),
        };
    };
    return QueryResourceFlowRequest;
}());
exports.default = QueryResourceFlowRequest;
//# sourceMappingURL=QueryResourceFlowRequest.js.map