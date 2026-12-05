"use strict";
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the 'License').
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the 'license' file accompanying this file. This file is distributed
on an 'AS IS' BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = require("tslib");
var AbstractGs2RestClient_1 = tslib_1.__importDefault(require("../core/AbstractGs2RestClient"));
var model_1 = require("../core/model");
var Result = tslib_1.__importStar(require("./result"));
var Gs2LogRestClient = /** @class */ (function (_super) {
    tslib_1.__extends(Gs2LogRestClient, _super);
    function Gs2LogRestClient(session) {
        return _super.call(this, session) || this;
    }
    Gs2LogRestClient.prototype.describeNamespaces = function (request) {
        var _a, _b, _c, _d;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region);
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_b = request.getContextStack()) !== null && _b !== void 0 ? _b : null,
            'pageToken': String((_c = request.getPageToken()) !== null && _c !== void 0 ? _c : null),
            'limit': String((_d = request.getLimit()) !== null && _d !== void 0 ? _d : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeNamespacesResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.createNamespace = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region);
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_b = request.getContextStack()) !== null && _b !== void 0 ? _b : null,
            'name': (_c = request.getName()) !== null && _c !== void 0 ? _c : null,
            'description': (_d = request.getDescription()) !== null && _d !== void 0 ? _d : null,
            'type': (_e = request.getType()) !== null && _e !== void 0 ? _e : null,
            'gcpCredentialJson': (_f = request.getGcpCredentialJson()) !== null && _f !== void 0 ? _f : null,
            'bigQueryDatasetName': (_g = request.getBigQueryDatasetName()) !== null && _g !== void 0 ? _g : null,
            'logExpireDays': (_h = request.getLogExpireDays()) !== null && _h !== void 0 ? _h : null,
            'awsRegion': (_j = request.getAwsRegion()) !== null && _j !== void 0 ? _j : null,
            'awsAccessKeyId': (_k = request.getAwsAccessKeyId()) !== null && _k !== void 0 ? _k : null,
            'awsSecretAccessKey': (_l = request.getAwsSecretAccessKey()) !== null && _l !== void 0 ? _l : null,
            'firehoseStreamName': (_m = request.getFirehoseStreamName()) !== null && _m !== void 0 ? _m : null,
            'firehoseCompressData': (_o = request.getFirehoseCompressData()) !== null && _o !== void 0 ? _o : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.CreateNamespaceResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getNamespaceStatus = function (request) {
        var _a, _b, _c, _d;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/status')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetNamespaceStatusResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getNamespace = function (request) {
        var _a, _b, _c, _d;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetNamespaceResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.updateNamespace = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'description': (_e = request.getDescription()) !== null && _e !== void 0 ? _e : null,
            'type': (_f = request.getType()) !== null && _f !== void 0 ? _f : null,
            'gcpCredentialJson': (_g = request.getGcpCredentialJson()) !== null && _g !== void 0 ? _g : null,
            'bigQueryDatasetName': (_h = request.getBigQueryDatasetName()) !== null && _h !== void 0 ? _h : null,
            'logExpireDays': (_j = request.getLogExpireDays()) !== null && _j !== void 0 ? _j : null,
            'awsRegion': (_k = request.getAwsRegion()) !== null && _k !== void 0 ? _k : null,
            'awsAccessKeyId': (_l = request.getAwsAccessKeyId()) !== null && _l !== void 0 ? _l : null,
            'awsSecretAccessKey': (_m = request.getAwsSecretAccessKey()) !== null && _m !== void 0 ? _m : null,
            'firehoseStreamName': (_o = request.getFirehoseStreamName()) !== null && _o !== void 0 ? _o : null,
            'firehoseCompressData': (_p = request.getFirehoseCompressData()) !== null && _p !== void 0 ? _p : null,
        };
        return this.request('PUT', url, headers, undefined, body).then(function (data) {
            return Result.UpdateNamespaceResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.deleteNamespace = function (request) {
        var _a, _b, _c, _d;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
        };
        return this.request('DELETE', url, headers, params, undefined).then(function (data) {
            return Result.DeleteNamespaceResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getServiceVersion = function (request) {
        var _a, _b;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/system/version')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region);
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_b = request.getContextStack()) !== null && _b !== void 0 ? _b : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetServiceVersionResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryAccessLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/access')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'begin': String((_j = request.getBegin()) !== null && _j !== void 0 ? _j : null),
            'end': String((_k = request.getEnd()) !== null && _k !== void 0 ? _k : null),
            'longTerm': String((_l = request.getLongTerm()) !== null && _l !== void 0 ? _l : null),
            'pageToken': String((_m = request.getPageToken()) !== null && _m !== void 0 ? _m : null),
            'limit': String((_o = request.getLimit()) !== null && _o !== void 0 ? _o : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.QueryAccessLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.countAccessLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/access/count')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'begin': String((_j = request.getBegin()) !== null && _j !== void 0 ? _j : null),
            'end': String((_k = request.getEnd()) !== null && _k !== void 0 ? _k : null),
            'longTerm': String((_l = request.getLongTerm()) !== null && _l !== void 0 ? _l : null),
            'pageToken': String((_m = request.getPageToken()) !== null && _m !== void 0 ? _m : null),
            'limit': String((_o = request.getLimit()) !== null && _o !== void 0 ? _o : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.CountAccessLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryIssueStampSheetLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/issue/stamp/sheet')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.QueryIssueStampSheetLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.countIssueStampSheetLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/issue/stamp/sheet/count')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.CountIssueStampSheetLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryExecuteStampSheetLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/execute/stamp/sheet')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.QueryExecuteStampSheetLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.countExecuteStampSheetLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/execute/stamp/sheet/count')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.CountExecuteStampSheetLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryExecuteStampTaskLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/execute/stamp/task')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.QueryExecuteStampTaskLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.countExecuteStampTaskLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/execute/stamp/task/count')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'service': String((_f = request.getService()) !== null && _f !== void 0 ? _f : null),
            'method': String((_g = request.getMethod()) !== null && _g !== void 0 ? _g : null),
            'userId': String((_h = request.getUserId()) !== null && _h !== void 0 ? _h : null),
            'action': String((_j = request.getAction()) !== null && _j !== void 0 ? _j : null),
            'begin': String((_k = request.getBegin()) !== null && _k !== void 0 ? _k : null),
            'end': String((_l = request.getEnd()) !== null && _l !== void 0 ? _l : null),
            'longTerm': String((_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null),
            'pageToken': String((_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null),
            'limit': String((_p = request.getLimit()) !== null && _p !== void 0 ? _p : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.CountExecuteStampTaskLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryInGameLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/ingame/log')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getDuplicationAvoider()) {
            headers['X-GS2-DUPLICATION-AVOIDER'] = (_d = request.getDuplicationAvoider()) !== null && _d !== void 0 ? _d : null;
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_e = request.getTimeOffsetToken()) !== null && _e !== void 0 ? _e : null;
        }
        var body = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'userId': (_g = request.getUserId()) !== null && _g !== void 0 ? _g : null,
            'tags': (_j = (_h = request.getTags()) === null || _h === void 0 ? void 0 : _h.map(function (item) { return item.toDict(); })) !== null && _j !== void 0 ? _j : null,
            'begin': (_k = request.getBegin()) !== null && _k !== void 0 ? _k : null,
            'end': (_l = request.getEnd()) !== null && _l !== void 0 ? _l : null,
            'longTerm': (_m = request.getLongTerm()) !== null && _m !== void 0 ? _m : null,
            'pageToken': (_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null,
            'limit': (_p = request.getLimit()) !== null && _p !== void 0 ? _p : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryInGameLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.sendInGameLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/ingame/log/user/me/send')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getAccessToken()) {
            headers['X-GS2-ACCESS-TOKEN'] = (_d = request.getAccessToken()) !== null && _d !== void 0 ? _d : null;
        }
        if (request.getDuplicationAvoider()) {
            headers['X-GS2-DUPLICATION-AVOIDER'] = (_e = request.getDuplicationAvoider()) !== null && _e !== void 0 ? _e : null;
        }
        var body = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'tags': (_h = (_g = request.getTags()) === null || _g === void 0 ? void 0 : _g.map(function (item) { return item.toDict(); })) !== null && _h !== void 0 ? _h : null,
            'payload': (_j = request.getPayload()) !== null && _j !== void 0 ? _j : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.SendInGameLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.sendInGameLogByUserId = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/ingame/log/user/{userId}/send')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{userId}', String((_d = request.getUserId()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getUserId()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getDuplicationAvoider()) {
            headers['X-GS2-DUPLICATION-AVOIDER'] = (_f = request.getDuplicationAvoider()) !== null && _f !== void 0 ? _f : null;
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_g = request.getTimeOffsetToken()) !== null && _g !== void 0 ? _g : null;
        }
        var body = {
            'contextStack': (_h = request.getContextStack()) !== null && _h !== void 0 ? _h : null,
            'tags': (_k = (_j = request.getTags()) === null || _j === void 0 ? void 0 : _j.map(function (item) { return item.toDict(); })) !== null && _k !== void 0 ? _k : null,
            'payload': (_l = request.getPayload()) !== null && _l !== void 0 ? _l : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.SendInGameLogByUserIdResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryAccessLogWithTelemetry = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/access/telemetry')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        if (request.getTimeOffsetToken()) {
            headers['X-GS2-TIME-OFFSET-TOKEN'] = (_d = request.getTimeOffsetToken()) !== null && _d !== void 0 ? _d : null;
        }
        var params = {
            'contextStack': (_e = request.getContextStack()) !== null && _e !== void 0 ? _e : null,
            'userId': String((_f = request.getUserId()) !== null && _f !== void 0 ? _f : null),
            'begin': String((_g = request.getBegin()) !== null && _g !== void 0 ? _g : null),
            'end': String((_h = request.getEnd()) !== null && _h !== void 0 ? _h : null),
            'longTerm': String((_j = request.getLongTerm()) !== null && _j !== void 0 ? _j : null),
            'pageToken': String((_k = request.getPageToken()) !== null && _k !== void 0 ? _k : null),
            'limit': String((_l = request.getLimit()) !== null && _l !== void 0 ? _l : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.QueryAccessLogWithTelemetryResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeInsights = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/insight')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'pageToken': String((_e = request.getPageToken()) !== null && _e !== void 0 ? _e : null),
            'limit': String((_f = request.getLimit()) !== null && _f !== void 0 ? _f : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeInsightsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.createInsight = function (request) {
        var _a, _b, _c, _d;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/insight')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.CreateInsightResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getInsight = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/insight/{insightName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{insightName}', String((_d = request.getInsightName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getInsightName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetInsightResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.deleteInsight = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/insight/{insightName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{insightName}', String((_d = request.getInsightName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getInsightName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('DELETE', url, headers, params, undefined).then(function (data) {
            return Result.DeleteInsightResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeFacetModels = function (request) {
        var _a, _b, _c, _d, _e, _f, _g;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/facet')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'namePrefix': String((_e = request.getNamePrefix()) !== null && _e !== void 0 ? _e : null),
            'pageToken': String((_f = request.getPageToken()) !== null && _f !== void 0 ? _f : null),
            'limit': String((_g = request.getLimit()) !== null && _g !== void 0 ? _g : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeFacetModelsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.createFacetModel = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/facet')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'field': (_e = request.getField()) !== null && _e !== void 0 ? _e : null,
            'type': (_f = request.getType()) !== null && _f !== void 0 ? _f : null,
            'displayName': (_g = request.getDisplayName()) !== null && _g !== void 0 ? _g : null,
            'order': (_h = request.getOrder()) !== null && _h !== void 0 ? _h : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.CreateFacetModelResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getFacetModel = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/facet/{field}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{field}', String((_d = request.getField()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getField()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetFacetModelResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.updateFacetModel = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/facet/{field}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{field}', String((_d = request.getField()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getField()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'type': (_g = request.getType()) !== null && _g !== void 0 ? _g : null,
            'displayName': (_h = request.getDisplayName()) !== null && _h !== void 0 ? _h : null,
            'order': (_j = request.getOrder()) !== null && _j !== void 0 ? _j : null,
        };
        return this.request('PUT', url, headers, undefined, body).then(function (data) {
            return Result.UpdateFacetModelResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.deleteFacetModel = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/facet/{field}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{field}', String((_d = request.getField()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getField()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('DELETE', url, headers, params, undefined).then(function (data) {
            return Result.DeleteFacetModelResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeDashboards = function (request) {
        var _a, _b, _c, _d, _e, _f, _g;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'namePrefix': String((_e = request.getNamePrefix()) !== null && _e !== void 0 ? _e : null),
            'pageToken': String((_f = request.getPageToken()) !== null && _f !== void 0 ? _f : null),
            'limit': String((_g = request.getLimit()) !== null && _g !== void 0 ? _g : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeDashboardsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.createDashboard = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'displayName': (_e = request.getDisplayName()) !== null && _e !== void 0 ? _e : null,
            'description': (_f = request.getDescription()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.CreateDashboardResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getDashboard = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard/{dashboardName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{dashboardName}', String((_d = request.getDashboardName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getDashboardName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetDashboardResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.updateDashboard = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard/{dashboardName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{dashboardName}', String((_d = request.getDashboardName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getDashboardName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'displayName': (_g = request.getDisplayName()) !== null && _g !== void 0 ? _g : null,
            'description': (_h = request.getDescription()) !== null && _h !== void 0 ? _h : null,
            'payload': (_j = request.getPayload()) !== null && _j !== void 0 ? _j : null,
        };
        return this.request('PUT', url, headers, undefined, body).then(function (data) {
            return Result.UpdateDashboardResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.duplicateDashboard = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard/{dashboardName}/copy')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{dashboardName}', String((_d = request.getDashboardName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getDashboardName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.DuplicateDashboardResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.deleteDashboard = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/dashboard/{dashboardName}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{dashboardName}', String((_d = request.getDashboardName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getDashboardName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('DELETE', url, headers, params, undefined).then(function (data) {
            return Result.DeleteDashboardResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/v2/query')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
            'query': (_g = request.getQuery()) !== null && _g !== void 0 ? _g : null,
            'pageToken': (_h = request.getPageToken()) !== null && _h !== void 0 ? _h : null,
            'limit': (_j = request.getLimit()) !== null && _j !== void 0 ? _j : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getLog = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/v2/query/{logRequestId}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{logRequestId}', String((_d = request.getLogRequestId()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getLogRequestId()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'begin': String((_g = request.getBegin()) !== null && _g !== void 0 ? _g : null),
            'end': String((_h = request.getEnd()) !== null && _h !== void 0 ? _h : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetLogResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryFacets = function (request) {
        var _a, _b, _c, _d, _e, _f, _g;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/v2/query/facet')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
            'query': (_g = request.getQuery()) !== null && _g !== void 0 ? _g : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryFacetsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryTimeseries = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/v2/timeseries')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
            'query': (_g = request.getQuery()) !== null && _g !== void 0 ? _g : null,
            'groupBy': (_h = request.getGroupBy()) !== null && _h !== void 0 ? _h : null,
            'aggregation': (_k = (_j = request.getAggregation()) === null || _j === void 0 ? void 0 : _j.toDict()) !== null && _k !== void 0 ? _k : null,
            'interval': (_l = request.getInterval()) !== null && _l !== void 0 ? _l : null,
            'seriesLimit': (_m = request.getSeriesLimit()) !== null && _m !== void 0 ? _m : null,
            'pageToken': (_o = request.getPageToken()) !== null && _o !== void 0 ? _o : null,
            'limit': (_p = request.getLimit()) !== null && _p !== void 0 ? _p : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryTimeseriesResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.getTrace = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/log/v2/trace/{traceId}')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{traceId}', String((_d = request.getTraceId()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getTraceId()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'begin': String((_g = request.getBegin()) !== null && _g !== void 0 ? _g : null),
            'end': String((_h = request.getEnd()) !== null && _h !== void 0 ? _h : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.GetTraceResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryMetricsTimeseries = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/metrics/timeseries')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
            'query': (_g = request.getQuery()) !== null && _g !== void 0 ? _g : null,
            'groupBy': (_h = request.getGroupBy()) !== null && _h !== void 0 ? _h : null,
            'aggregations': (_k = (_j = request.getAggregations()) === null || _j === void 0 ? void 0 : _j.map(function (item) { return item.toDict(); })) !== null && _k !== void 0 ? _k : null,
            'interval': (_l = request.getInterval()) !== null && _l !== void 0 ? _l : null,
            'seriesLimit': (_m = request.getSeriesLimit()) !== null && _m !== void 0 ? _m : null,
            'orderKey': (_o = request.getOrderKey()) !== null && _o !== void 0 ? _o : null,
            'orderBy': (_p = request.getOrderBy()) !== null && _p !== void 0 ? _p : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryMetricsTimeseriesResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeMetrics = function (request) {
        var _a, _b, _c, _d, _e, _f, _g;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/metrics')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'namePrefix': String((_e = request.getNamePrefix()) !== null && _e !== void 0 ? _e : null),
            'pageToken': String((_f = request.getPageToken()) !== null && _f !== void 0 ? _f : null),
            'limit': String((_g = request.getLimit()) !== null && _g !== void 0 ? _g : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeMetricsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeLabelValues = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/model/metrics/{metricName}/label')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'))
            .replace('{metricName}', String((_d = request.getMetricName()) !== null && _d !== void 0 ? _d : 'null') === "" ? "null" : String((_e = request.getMetricName()) !== null && _e !== void 0 ? _e : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var params = {
            'contextStack': (_f = request.getContextStack()) !== null && _f !== void 0 ? _f : null,
            'labelNamePrefix': String((_g = request.getLabelNamePrefix()) !== null && _g !== void 0 ? _g : null),
            'pageToken': String((_h = request.getPageToken()) !== null && _h !== void 0 ? _h : null),
            'limit': String((_j = request.getLimit()) !== null && _j !== void 0 ? _j : null),
        };
        return this.request('GET', url, headers, params, undefined).then(function (data) {
            return Result.DescribeLabelValuesResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.queryResourceFlow = function (request) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/metrics/resourceFlow')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
            'pivotType': (_g = request.getPivotType()) !== null && _g !== void 0 ? _g : null,
            'pivotKey': (_h = request.getPivotKey()) !== null && _h !== void 0 ? _h : null,
            'maxNodesPerColumn': (_j = request.getMaxNodesPerColumn()) !== null && _j !== void 0 ? _j : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.QueryResourceFlowResult.fromDict(data);
        });
    };
    Gs2LogRestClient.prototype.describeResourceFlowPivots = function (request) {
        var _a, _b, _c, _d, _e, _f;
        var url = (((_a = Gs2LogRestClient.ENDPOINT_HOST) !== null && _a !== void 0 ? _a : model_1.Gs2Constant.ENDPOINT_HOST) + '/{namespaceName}/metrics/resourceFlow/pivots')
            .replace('{service}', 'log')
            .replace('{region}', this.session.region)
            .replace('{namespaceName}', String((_b = request.getNamespaceName()) !== null && _b !== void 0 ? _b : 'null') === "" ? "null" : String((_c = request.getNamespaceName()) !== null && _c !== void 0 ? _c : 'null'));
        var headers = this.createAuthorizedHeaders();
        if (request.getRequestId()) {
            headers['X-GS2-REQUEST-ID'] = request.getRequestId();
        }
        var body = {
            'contextStack': (_d = request.getContextStack()) !== null && _d !== void 0 ? _d : null,
            'begin': (_e = request.getBegin()) !== null && _e !== void 0 ? _e : null,
            'end': (_f = request.getEnd()) !== null && _f !== void 0 ? _f : null,
        };
        return this.request('POST', url, headers, undefined, body).then(function (data) {
            return Result.DescribeResourceFlowPivotsResult.fromDict(data);
        });
    };
    Gs2LogRestClient.ENDPOINT_HOST = null;
    return Gs2LogRestClient;
}(AbstractGs2RestClient_1.default));
exports.default = Gs2LogRestClient;
//# sourceMappingURL=rest.js.map