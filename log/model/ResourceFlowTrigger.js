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
var ResourceFlowTrigger = /** @class */ (function () {
    function ResourceFlowTrigger() {
        this.key = null;
        this.count = null;
    }
    ResourceFlowTrigger.prototype.getKey = function () {
        return this.key;
    };
    ResourceFlowTrigger.prototype.setKey = function (key) {
        this.key = key;
        return this;
    };
    ResourceFlowTrigger.prototype.withKey = function (key) {
        this.key = key;
        return this;
    };
    ResourceFlowTrigger.prototype.getCount = function () {
        return this.count;
    };
    ResourceFlowTrigger.prototype.setCount = function (count) {
        this.count = count;
        return this;
    };
    ResourceFlowTrigger.prototype.withCount = function (count) {
        this.count = count;
        return this;
    };
    ResourceFlowTrigger.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new ResourceFlowTrigger()
            .withKey(data["key"])
            .withCount(data["count"]);
    };
    ResourceFlowTrigger.prototype.toDict = function () {
        return {
            "key": this.getKey(),
            "count": this.getCount(),
        };
    };
    return ResourceFlowTrigger;
}());
exports.default = ResourceFlowTrigger;
//# sourceMappingURL=ResourceFlowTrigger.js.map