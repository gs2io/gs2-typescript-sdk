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
var DeleteClusterRankingReceivedRewardByStampSheetRequest = /** @class */ (function () {
    function DeleteClusterRankingReceivedRewardByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.fromDict = function (data) {
        return new DeleteClusterRankingReceivedRewardByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    DeleteClusterRankingReceivedRewardByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return DeleteClusterRankingReceivedRewardByStampSheetRequest;
}());
exports.default = DeleteClusterRankingReceivedRewardByStampSheetRequest;
//# sourceMappingURL=DeleteClusterRankingReceivedRewardByStampSheetRequest.js.map