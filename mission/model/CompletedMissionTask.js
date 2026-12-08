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
var CompletedMissionTask = /** @class */ (function () {
    function CompletedMissionTask() {
        this.missionGroupName = null;
        this.missionTaskName = null;
    }
    CompletedMissionTask.prototype.getMissionGroupName = function () {
        return this.missionGroupName;
    };
    CompletedMissionTask.prototype.setMissionGroupName = function (missionGroupName) {
        this.missionGroupName = missionGroupName;
        return this;
    };
    CompletedMissionTask.prototype.withMissionGroupName = function (missionGroupName) {
        this.missionGroupName = missionGroupName;
        return this;
    };
    CompletedMissionTask.prototype.getMissionTaskName = function () {
        return this.missionTaskName;
    };
    CompletedMissionTask.prototype.setMissionTaskName = function (missionTaskName) {
        this.missionTaskName = missionTaskName;
        return this;
    };
    CompletedMissionTask.prototype.withMissionTaskName = function (missionTaskName) {
        this.missionTaskName = missionTaskName;
        return this;
    };
    CompletedMissionTask.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new CompletedMissionTask()
            .withMissionGroupName(data["missionGroupName"])
            .withMissionTaskName(data["missionTaskName"]);
    };
    CompletedMissionTask.prototype.toDict = function () {
        return {
            "missionGroupName": this.getMissionGroupName(),
            "missionTaskName": this.getMissionTaskName(),
        };
    };
    return CompletedMissionTask;
}());
exports.default = CompletedMissionTask;
//# sourceMappingURL=CompletedMissionTask.js.map