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
var Maintenance = /** @class */ (function () {
    function Maintenance() {
        this.name = null;
        this.metadata = null;
        this.stopsAllApis = null;
        this.endAt = null;
    }
    Maintenance.prototype.getName = function () {
        return this.name;
    };
    Maintenance.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    Maintenance.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    Maintenance.prototype.getMetadata = function () {
        return this.metadata;
    };
    Maintenance.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    Maintenance.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    Maintenance.prototype.getStopsAllApis = function () {
        return this.stopsAllApis;
    };
    Maintenance.prototype.setStopsAllApis = function (stopsAllApis) {
        this.stopsAllApis = stopsAllApis;
        return this;
    };
    Maintenance.prototype.withStopsAllApis = function (stopsAllApis) {
        this.stopsAllApis = stopsAllApis;
        return this;
    };
    Maintenance.prototype.getEndAt = function () {
        return this.endAt;
    };
    Maintenance.prototype.setEndAt = function (endAt) {
        this.endAt = endAt;
        return this;
    };
    Maintenance.prototype.withEndAt = function (endAt) {
        this.endAt = endAt;
        return this;
    };
    Maintenance.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new Maintenance()
            .withName(data["name"])
            .withMetadata(data["metadata"])
            .withStopsAllApis(data["stopsAllApis"])
            .withEndAt(data["endAt"]);
    };
    Maintenance.prototype.toDict = function () {
        return {
            "name": this.getName(),
            "metadata": this.getMetadata(),
            "stopsAllApis": this.getStopsAllApis(),
            "endAt": this.getEndAt(),
        };
    };
    return Maintenance;
}());
exports.default = Maintenance;
//# sourceMappingURL=Maintenance.js.map