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
var ResourceFlowNode = /** @class */ (function () {
    function ResourceFlowNode() {
        this.column = null;
        this.kind = null;
        this.key = null;
    }
    ResourceFlowNode.prototype.getColumn = function () {
        return this.column;
    };
    ResourceFlowNode.prototype.setColumn = function (column) {
        this.column = column;
        return this;
    };
    ResourceFlowNode.prototype.withColumn = function (column) {
        this.column = column;
        return this;
    };
    ResourceFlowNode.prototype.getKind = function () {
        return this.kind;
    };
    ResourceFlowNode.prototype.setKind = function (kind) {
        this.kind = kind;
        return this;
    };
    ResourceFlowNode.prototype.withKind = function (kind) {
        this.kind = kind;
        return this;
    };
    ResourceFlowNode.prototype.getKey = function () {
        return this.key;
    };
    ResourceFlowNode.prototype.setKey = function (key) {
        this.key = key;
        return this;
    };
    ResourceFlowNode.prototype.withKey = function (key) {
        this.key = key;
        return this;
    };
    ResourceFlowNode.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new ResourceFlowNode()
            .withColumn(data["column"])
            .withKind(data["kind"])
            .withKey(data["key"]);
    };
    ResourceFlowNode.prototype.toDict = function () {
        return {
            "column": this.getColumn(),
            "kind": this.getKind(),
            "key": this.getKey(),
        };
    };
    return ResourceFlowNode;
}());
exports.default = ResourceFlowNode;
//# sourceMappingURL=ResourceFlowNode.js.map