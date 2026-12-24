/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $Array = $util.global.Array, $String = $util.global.String, $parseInt = $util.global.parseInt, $Number = $util.global.Number, $BigInt = $util.global.BigInt, $isFinite = $util.global.isFinite, $Boolean = $util.global.Boolean;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const org = $root.org = (() => {

    /**
     * Namespace org.
     * @exports org
     * @namespace
     */
    const org = {};

    org.jetbrains = (function() {

        /**
         * Namespace jetbrains.
         * @memberof org
         * @namespace
         */
        const jetbrains = {};

        jetbrains.kotlin = (function() {

            /**
             * Namespace kotlin.
             * @memberof org.jetbrains
             * @namespace
             */
            const kotlin = {};

            kotlin.metadata = (function() {

                /**
                 * Namespace metadata.
                 * @memberof org.jetbrains.kotlin
                 * @namespace
                 */
                const metadata = {};

                metadata.jvm = (function() {

                    /**
                     * Namespace jvm.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @namespace
                     */
                    const jvm = {};

                    jvm.Module = (function() {

                        /**
                         * Properties of a Module.
                         * @typedef {Object} org.jetbrains.kotlin.metadata.jvm.Module.$Properties
                         * @property {Array.<org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties>|null} [packageParts] Module packageParts
                         * @property {Array.<org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties>|null} [metadataParts] Module metadataParts
                         * @property {Array.<string>|null} [jvmPackageName] Module jvmPackageName
                         * @property {org.jetbrains.kotlin.metadata.StringTable.$Properties|null} [stringTable] Module stringTable
                         * @property {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null} [qualifiedNameTable] Module qualifiedNameTable
                         * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Module annotation
                         * @property {Array.<org.jetbrains.kotlin.metadata.Class.$Properties>|null} [optionalAnnotationClass] Module optionalAnnotationClass
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */

                        /**
                         * Properties of a Module.
                         * @memberof org.jetbrains.kotlin.metadata.jvm
                         * @interface IModule
                         * @augments org.jetbrains.kotlin.metadata.jvm.Module.$Properties
                         * @deprecated Use org.jetbrains.kotlin.metadata.jvm.Module.$Properties instead.
                         */

                        /**
                         * Shape of a Module.
                         * @typedef {org.jetbrains.kotlin.metadata.jvm.Module.$Properties} org.jetbrains.kotlin.metadata.jvm.Module.$Shape
                         */

                        /**
                         * Constructs a new Module.
                         * @memberof org.jetbrains.kotlin.metadata.jvm
                         * @classdesc Represents a Module.
                         * @constructor
                         * @param {org.jetbrains.kotlin.metadata.jvm.Module.$Properties=} [properties] Properties to set
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */
                        const Module = function (properties) {
                            this.packageParts = [];
                            this.metadataParts = [];
                            this.jvmPackageName = [];
                            this.annotation = [];
                            this.optionalAnnotationClass = [];
                            if (properties)
                                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                        this[keys[i]] = properties[keys[i]];
                        };

                        /**
                         * Module packageParts.
                         * @member {Array.<org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties>} packageParts
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.packageParts = $util.emptyArray;

                        /**
                         * Module metadataParts.
                         * @member {Array.<org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties>} metadataParts
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.metadataParts = $util.emptyArray;

                        /**
                         * Module jvmPackageName.
                         * @member {Array.<string>} jvmPackageName
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.jvmPackageName = $util.emptyArray;

                        /**
                         * Module stringTable.
                         * @member {org.jetbrains.kotlin.metadata.StringTable.$Properties|null|undefined} stringTable
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.stringTable = null;

                        /**
                         * Module qualifiedNameTable.
                         * @member {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null|undefined} qualifiedNameTable
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.qualifiedNameTable = null;

                        /**
                         * Module annotation.
                         * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.annotation = $util.emptyArray;

                        /**
                         * Module optionalAnnotationClass.
                         * @member {Array.<org.jetbrains.kotlin.metadata.Class.$Properties>} optionalAnnotationClass
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         */
                        Module.prototype.optionalAnnotationClass = $util.emptyArray;

                        /**
                         * Decodes a Module message from the specified reader or buffer.
                         * @function decode
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape} Module
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Module.decode = function (reader, length, _end, _depth, _target) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $Reader.recursionLimit)
                                throw $Error("max depth exceeded");
                            let end, message;
                            if (length === $undefined)
                                end = reader.len;
                            else {
                                end = reader.pos + length;
                                if (end > reader.len)
                                    throw $RangeError("index out of range");
                                length = reader.len;
                                reader.len = end;
                            }
                            message = _target || new $root.org.jetbrains.kotlin.metadata.jvm.Module();
                            while (reader.pos < end) {
                                let start = reader.pos;
                                let tag = reader.tag();
                                if (tag === _end) {
                                    _end = $undefined;
                                    break;
                                }
                                let wireType = tag & 7;
                                switch (tag >>>= 3) {
                                case 1: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.packageParts && message.packageParts.length))
                                            message.packageParts = [];
                                        message.packageParts.push($root.org.jetbrains.kotlin.metadata.jvm.PackageParts.decode(reader, reader.size(), $undefined, _depth + 1));
                                        continue;
                                    }
                                case 2: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.metadataParts && message.metadataParts.length))
                                            message.metadataParts = [];
                                        message.metadataParts.push($root.org.jetbrains.kotlin.metadata.jvm.PackageParts.decode(reader, reader.size(), $undefined, _depth + 1));
                                        continue;
                                    }
                                case 3: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.jvmPackageName && message.jvmPackageName.length))
                                            message.jvmPackageName = [];
                                        message.jvmPackageName.push(reader.string());
                                        continue;
                                    }
                                case 4: {
                                        if (wireType !== 2)
                                            break;
                                        message.stringTable = $root.org.jetbrains.kotlin.metadata.StringTable.decode(reader, reader.size(), $undefined, _depth + 1, message.stringTable);
                                        continue;
                                    }
                                case 5: {
                                        if (wireType !== 2)
                                            break;
                                        message.qualifiedNameTable = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.decode(reader, reader.size(), $undefined, _depth + 1, message.qualifiedNameTable);
                                        continue;
                                    }
                                case 6: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.annotation && message.annotation.length))
                                            message.annotation = [];
                                        message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                        continue;
                                    }
                                case 16: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.optionalAnnotationClass && message.optionalAnnotationClass.length))
                                            message.optionalAnnotationClass = [];
                                        message.optionalAnnotationClass.push($root.org.jetbrains.kotlin.metadata.Class.decode(reader, reader.size(), $undefined, _depth + 1));
                                        continue;
                                    }
                                }
                                reader.skipType(wireType, _depth, tag);
                                if (!reader.discardUnknown) {
                                    $util.makeProp(message, "$unknowns", false);
                                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                }
                            }
                            if (length !== $undefined) {
                                if (reader.pos !== end)
                                    throw $RangeError("index out of range");
                                reader.len = length;
                            }
                            if (_end !== $undefined)
                                throw $Error("missing end group");
                            return message;
                        };

                        /**
                         * Decodes a Module message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape} Module
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Module.decodeDelimited = function(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.size());
                        };

                        /**
                         * Creates a Module message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {org.jetbrains.kotlin.metadata.jvm.Module} Module
                         */
                        Module.fromObject = function (object, _depth) {
                            if (object instanceof $root.org.jetbrains.kotlin.metadata.jvm.Module)
                                return object;
                            if (!$util.isObject(object))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module: object expected");
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let message = new $root.org.jetbrains.kotlin.metadata.jvm.Module();
                            if (object.packageParts) {
                                if (!$Array.isArray(object.packageParts))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.packageParts: array expected");
                                message.packageParts = $Array(object.packageParts.length);
                                for (let i = 0; i < object.packageParts.length; ++i) {
                                    if (!$util.isObject(object.packageParts[i]))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.packageParts: object expected");
                                    message.packageParts[i] = $root.org.jetbrains.kotlin.metadata.jvm.PackageParts.fromObject(object.packageParts[i], _depth + 1);
                                }
                            }
                            if (object.metadataParts) {
                                if (!$Array.isArray(object.metadataParts))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.metadataParts: array expected");
                                message.metadataParts = $Array(object.metadataParts.length);
                                for (let i = 0; i < object.metadataParts.length; ++i) {
                                    if (!$util.isObject(object.metadataParts[i]))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.metadataParts: object expected");
                                    message.metadataParts[i] = $root.org.jetbrains.kotlin.metadata.jvm.PackageParts.fromObject(object.metadataParts[i], _depth + 1);
                                }
                            }
                            if (object.jvmPackageName) {
                                if (!$Array.isArray(object.jvmPackageName))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.jvmPackageName: array expected");
                                message.jvmPackageName = $Array(object.jvmPackageName.length);
                                for (let i = 0; i < object.jvmPackageName.length; ++i)
                                    message.jvmPackageName[i] = $String(object.jvmPackageName[i]);
                            }
                            if (object.stringTable != null) {
                                if (!$util.isObject(object.stringTable))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.stringTable: object expected");
                                message.stringTable = $root.org.jetbrains.kotlin.metadata.StringTable.fromObject(object.stringTable, _depth + 1);
                            }
                            if (object.qualifiedNameTable != null) {
                                if (!$util.isObject(object.qualifiedNameTable))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.qualifiedNameTable: object expected");
                                message.qualifiedNameTable = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.fromObject(object.qualifiedNameTable, _depth + 1);
                            }
                            if (object.annotation) {
                                if (!$Array.isArray(object.annotation))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.annotation: array expected");
                                message.annotation = $Array(object.annotation.length);
                                for (let i = 0; i < object.annotation.length; ++i) {
                                    if (!$util.isObject(object.annotation[i]))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.annotation: object expected");
                                    message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                                }
                            }
                            if (object.optionalAnnotationClass) {
                                if (!$Array.isArray(object.optionalAnnotationClass))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.optionalAnnotationClass: array expected");
                                message.optionalAnnotationClass = $Array(object.optionalAnnotationClass.length);
                                for (let i = 0; i < object.optionalAnnotationClass.length; ++i) {
                                    if (!$util.isObject(object.optionalAnnotationClass[i]))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.Module.optionalAnnotationClass: object expected");
                                    message.optionalAnnotationClass[i] = $root.org.jetbrains.kotlin.metadata.Class.fromObject(object.optionalAnnotationClass[i], _depth + 1);
                                }
                            }
                            return message;
                        };

                        /**
                         * Creates a plain object from a Module message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @static
                         * @param {org.jetbrains.kotlin.metadata.jvm.Module} message Module
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        Module.toObject = function (message, options, _depth) {
                            if (!options)
                                options = {};
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let object = {};
                            if (options.arrays || options.defaults) {
                                object.packageParts = [];
                                object.metadataParts = [];
                                object.jvmPackageName = [];
                                object.annotation = [];
                                object.optionalAnnotationClass = [];
                            }
                            if (options.defaults) {
                                object.stringTable = null;
                                object.qualifiedNameTable = null;
                            }
                            if (message.packageParts && message.packageParts.length) {
                                object.packageParts = $Array(message.packageParts.length);
                                for (let j = 0; j < message.packageParts.length; ++j)
                                    object.packageParts[j] = $root.org.jetbrains.kotlin.metadata.jvm.PackageParts.toObject(message.packageParts[j], options, _depth + 1);
                            }
                            if (message.metadataParts && message.metadataParts.length) {
                                object.metadataParts = $Array(message.metadataParts.length);
                                for (let j = 0; j < message.metadataParts.length; ++j)
                                    object.metadataParts[j] = $root.org.jetbrains.kotlin.metadata.jvm.PackageParts.toObject(message.metadataParts[j], options, _depth + 1);
                            }
                            if (message.jvmPackageName && message.jvmPackageName.length) {
                                object.jvmPackageName = $Array(message.jvmPackageName.length);
                                for (let j = 0; j < message.jvmPackageName.length; ++j)
                                    object.jvmPackageName[j] = message.jvmPackageName[j];
                            }
                            if (message.stringTable != null && $Object.hasOwnProperty.call(message, "stringTable"))
                                object.stringTable = $root.org.jetbrains.kotlin.metadata.StringTable.toObject(message.stringTable, options, _depth + 1);
                            if (message.qualifiedNameTable != null && $Object.hasOwnProperty.call(message, "qualifiedNameTable"))
                                object.qualifiedNameTable = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.toObject(message.qualifiedNameTable, options, _depth + 1);
                            if (message.annotation && message.annotation.length) {
                                object.annotation = $Array(message.annotation.length);
                                for (let j = 0; j < message.annotation.length; ++j)
                                    object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                            }
                            if (message.optionalAnnotationClass && message.optionalAnnotationClass.length) {
                                object.optionalAnnotationClass = $Array(message.optionalAnnotationClass.length);
                                for (let j = 0; j < message.optionalAnnotationClass.length; ++j)
                                    object.optionalAnnotationClass[j] = $root.org.jetbrains.kotlin.metadata.Class.toObject(message.optionalAnnotationClass[j], options, _depth + 1);
                            }
                            return object;
                        };

                        /**
                         * Converts this Module to JSON.
                         * @function toJSON
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        Module.prototype.toJSON = function() {
                            return Module.toObject(this, $protobuf.util.toJSONOptions);
                        };

                        /**
                         * Gets the type url for Module
                         * @function getTypeUrl
                         * @memberof org.jetbrains.kotlin.metadata.jvm.Module
                         * @static
                         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns {string} The type url
                         */
                        Module.getTypeUrl = function(prefix) {
                            if (prefix === $undefined)
                                prefix = "type.googleapis.com";
                            return prefix + "/org.jetbrains.kotlin.metadata.jvm.Module";
                        };

                        return Module;
                    })();

                    jvm.PackageParts = (function() {

                        /**
                         * Properties of a PackageParts.
                         * @typedef {Object} org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties
                         * @property {string} packageFqName PackageParts packageFqName
                         * @property {Array.<string>|null} [shortClassName] PackageParts shortClassName
                         * @property {Array.<number>|null} [multifileFacadeShortNameId] PackageParts multifileFacadeShortNameId
                         * @property {Array.<string>|null} [multifileFacadeShortName] PackageParts multifileFacadeShortName
                         * @property {Array.<string>|null} [classWithJvmPackageNameShortName] PackageParts classWithJvmPackageNameShortName
                         * @property {Array.<number>|null} [classWithJvmPackageNameMultifileFacadeShortNameId] PackageParts classWithJvmPackageNameMultifileFacadeShortNameId
                         * @property {Array.<number>|null} [classWithJvmPackageNamePackageId] PackageParts classWithJvmPackageNamePackageId
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */

                        /**
                         * Properties of a PackageParts.
                         * @memberof org.jetbrains.kotlin.metadata.jvm
                         * @interface IPackageParts
                         * @augments org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties
                         * @deprecated Use org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties instead.
                         */

                        /**
                         * Shape of a PackageParts.
                         * @typedef {org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties} org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape
                         */

                        /**
                         * Constructs a new PackageParts.
                         * @memberof org.jetbrains.kotlin.metadata.jvm
                         * @classdesc Represents a PackageParts.
                         * @constructor
                         * @param {org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties=} [properties] Properties to set
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */
                        const PackageParts = function (properties) {
                            this.shortClassName = [];
                            this.multifileFacadeShortNameId = [];
                            this.multifileFacadeShortName = [];
                            this.classWithJvmPackageNameShortName = [];
                            this.classWithJvmPackageNameMultifileFacadeShortNameId = [];
                            this.classWithJvmPackageNamePackageId = [];
                            if (properties)
                                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                        this[keys[i]] = properties[keys[i]];
                        };

                        /**
                         * PackageParts packageFqName.
                         * @member {string} packageFqName
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.packageFqName = "";

                        /**
                         * PackageParts shortClassName.
                         * @member {Array.<string>} shortClassName
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.shortClassName = $util.emptyArray;

                        /**
                         * PackageParts multifileFacadeShortNameId.
                         * @member {Array.<number>} multifileFacadeShortNameId
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.multifileFacadeShortNameId = $util.emptyArray;

                        /**
                         * PackageParts multifileFacadeShortName.
                         * @member {Array.<string>} multifileFacadeShortName
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.multifileFacadeShortName = $util.emptyArray;

                        /**
                         * PackageParts classWithJvmPackageNameShortName.
                         * @member {Array.<string>} classWithJvmPackageNameShortName
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.classWithJvmPackageNameShortName = $util.emptyArray;

                        /**
                         * PackageParts classWithJvmPackageNameMultifileFacadeShortNameId.
                         * @member {Array.<number>} classWithJvmPackageNameMultifileFacadeShortNameId
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.classWithJvmPackageNameMultifileFacadeShortNameId = $util.emptyArray;

                        /**
                         * PackageParts classWithJvmPackageNamePackageId.
                         * @member {Array.<number>} classWithJvmPackageNamePackageId
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         */
                        PackageParts.prototype.classWithJvmPackageNamePackageId = $util.emptyArray;

                        /**
                         * Decodes a PackageParts message from the specified reader or buffer.
                         * @function decode
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape} PackageParts
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        PackageParts.decode = function (reader, length, _end, _depth, _target) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $Reader.recursionLimit)
                                throw $Error("max depth exceeded");
                            let end, message;
                            if (length === $undefined)
                                end = reader.len;
                            else {
                                end = reader.pos + length;
                                if (end > reader.len)
                                    throw $RangeError("index out of range");
                                length = reader.len;
                                reader.len = end;
                            }
                            message = _target || new $root.org.jetbrains.kotlin.metadata.jvm.PackageParts();
                            while (reader.pos < end) {
                                let start = reader.pos;
                                let tag = reader.tag();
                                if (tag === _end) {
                                    _end = $undefined;
                                    break;
                                }
                                let wireType = tag & 7;
                                switch (tag >>>= 3) {
                                case 1: {
                                        if (wireType !== 2)
                                            break;
                                        message.packageFqName = reader.string();
                                        continue;
                                    }
                                case 2: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.shortClassName && message.shortClassName.length))
                                            message.shortClassName = [];
                                        message.shortClassName.push(reader.string());
                                        continue;
                                    }
                                case 3: {
                                        if (wireType === 2) {
                                            if (!(message.multifileFacadeShortNameId && message.multifileFacadeShortNameId.length))
                                                message.multifileFacadeShortNameId = [];
                                            reader.int32s(message.multifileFacadeShortNameId);
                                            continue;
                                        }
                                        if (wireType !== 0)
                                            break;
                                        if (!(message.multifileFacadeShortNameId && message.multifileFacadeShortNameId.length))
                                            message.multifileFacadeShortNameId = [];
                                        message.multifileFacadeShortNameId.push(reader.int32());
                                        continue;
                                    }
                                case 4: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.multifileFacadeShortName && message.multifileFacadeShortName.length))
                                            message.multifileFacadeShortName = [];
                                        message.multifileFacadeShortName.push(reader.string());
                                        continue;
                                    }
                                case 5: {
                                        if (wireType !== 2)
                                            break;
                                        if (!(message.classWithJvmPackageNameShortName && message.classWithJvmPackageNameShortName.length))
                                            message.classWithJvmPackageNameShortName = [];
                                        message.classWithJvmPackageNameShortName.push(reader.string());
                                        continue;
                                    }
                                case 7: {
                                        if (wireType === 2) {
                                            if (!(message.classWithJvmPackageNameMultifileFacadeShortNameId && message.classWithJvmPackageNameMultifileFacadeShortNameId.length))
                                                message.classWithJvmPackageNameMultifileFacadeShortNameId = [];
                                            reader.int32s(message.classWithJvmPackageNameMultifileFacadeShortNameId);
                                            continue;
                                        }
                                        if (wireType !== 0)
                                            break;
                                        if (!(message.classWithJvmPackageNameMultifileFacadeShortNameId && message.classWithJvmPackageNameMultifileFacadeShortNameId.length))
                                            message.classWithJvmPackageNameMultifileFacadeShortNameId = [];
                                        message.classWithJvmPackageNameMultifileFacadeShortNameId.push(reader.int32());
                                        continue;
                                    }
                                case 6: {
                                        if (wireType === 2) {
                                            if (!(message.classWithJvmPackageNamePackageId && message.classWithJvmPackageNamePackageId.length))
                                                message.classWithJvmPackageNamePackageId = [];
                                            reader.int32s(message.classWithJvmPackageNamePackageId);
                                            continue;
                                        }
                                        if (wireType !== 0)
                                            break;
                                        if (!(message.classWithJvmPackageNamePackageId && message.classWithJvmPackageNamePackageId.length))
                                            message.classWithJvmPackageNamePackageId = [];
                                        message.classWithJvmPackageNamePackageId.push(reader.int32());
                                        continue;
                                    }
                                }
                                reader.skipType(wireType, _depth, tag);
                                if (!reader.discardUnknown) {
                                    $util.makeProp(message, "$unknowns", false);
                                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                }
                            }
                            if (length !== $undefined) {
                                if (reader.pos !== end)
                                    throw $RangeError("index out of range");
                                reader.len = length;
                            }
                            if (_end !== $undefined)
                                throw $Error("missing end group");
                            if (!$Object.hasOwnProperty.call(message, "packageFqName"))
                                throw $util.ProtocolError("missing required 'packageFqName'", { instance: message });
                            return message;
                        };

                        /**
                         * Decodes a PackageParts message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape} PackageParts
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        PackageParts.decodeDelimited = function(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.size());
                        };

                        /**
                         * Creates a PackageParts message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {org.jetbrains.kotlin.metadata.jvm.PackageParts} PackageParts
                         */
                        PackageParts.fromObject = function (object, _depth) {
                            if (object instanceof $root.org.jetbrains.kotlin.metadata.jvm.PackageParts)
                                return object;
                            if (!$util.isObject(object))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts: object expected");
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let message = new $root.org.jetbrains.kotlin.metadata.jvm.PackageParts();
                            if (object.packageFqName != null)
                                message.packageFqName = $String(object.packageFqName);
                            if (object.shortClassName) {
                                if (!$Array.isArray(object.shortClassName))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.shortClassName: array expected");
                                message.shortClassName = $Array(object.shortClassName.length);
                                for (let i = 0; i < object.shortClassName.length; ++i)
                                    message.shortClassName[i] = $String(object.shortClassName[i]);
                            }
                            if (object.multifileFacadeShortNameId) {
                                if (!$Array.isArray(object.multifileFacadeShortNameId))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.multifileFacadeShortNameId: array expected");
                                message.multifileFacadeShortNameId = $Array(object.multifileFacadeShortNameId.length);
                                for (let i = 0; i < object.multifileFacadeShortNameId.length; ++i)
                                    message.multifileFacadeShortNameId[i] = object.multifileFacadeShortNameId[i] | 0;
                            }
                            if (object.multifileFacadeShortName) {
                                if (!$Array.isArray(object.multifileFacadeShortName))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.multifileFacadeShortName: array expected");
                                message.multifileFacadeShortName = $Array(object.multifileFacadeShortName.length);
                                for (let i = 0; i < object.multifileFacadeShortName.length; ++i)
                                    message.multifileFacadeShortName[i] = $String(object.multifileFacadeShortName[i]);
                            }
                            if (object.classWithJvmPackageNameShortName) {
                                if (!$Array.isArray(object.classWithJvmPackageNameShortName))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.classWithJvmPackageNameShortName: array expected");
                                message.classWithJvmPackageNameShortName = $Array(object.classWithJvmPackageNameShortName.length);
                                for (let i = 0; i < object.classWithJvmPackageNameShortName.length; ++i)
                                    message.classWithJvmPackageNameShortName[i] = $String(object.classWithJvmPackageNameShortName[i]);
                            }
                            if (object.classWithJvmPackageNameMultifileFacadeShortNameId) {
                                if (!$Array.isArray(object.classWithJvmPackageNameMultifileFacadeShortNameId))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.classWithJvmPackageNameMultifileFacadeShortNameId: array expected");
                                message.classWithJvmPackageNameMultifileFacadeShortNameId = $Array(object.classWithJvmPackageNameMultifileFacadeShortNameId.length);
                                for (let i = 0; i < object.classWithJvmPackageNameMultifileFacadeShortNameId.length; ++i)
                                    message.classWithJvmPackageNameMultifileFacadeShortNameId[i] = object.classWithJvmPackageNameMultifileFacadeShortNameId[i] | 0;
                            }
                            if (object.classWithJvmPackageNamePackageId) {
                                if (!$Array.isArray(object.classWithJvmPackageNamePackageId))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.jvm.PackageParts.classWithJvmPackageNamePackageId: array expected");
                                message.classWithJvmPackageNamePackageId = $Array(object.classWithJvmPackageNamePackageId.length);
                                for (let i = 0; i < object.classWithJvmPackageNamePackageId.length; ++i)
                                    message.classWithJvmPackageNamePackageId[i] = object.classWithJvmPackageNamePackageId[i] | 0;
                            }
                            return message;
                        };

                        /**
                         * Creates a plain object from a PackageParts message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @static
                         * @param {org.jetbrains.kotlin.metadata.jvm.PackageParts} message PackageParts
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        PackageParts.toObject = function (message, options, _depth) {
                            if (!options)
                                options = {};
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let object = {};
                            if (options.arrays || options.defaults) {
                                object.shortClassName = [];
                                object.multifileFacadeShortNameId = [];
                                object.multifileFacadeShortName = [];
                                object.classWithJvmPackageNameShortName = [];
                                object.classWithJvmPackageNamePackageId = [];
                                object.classWithJvmPackageNameMultifileFacadeShortNameId = [];
                            }
                            if (options.defaults)
                                object.packageFqName = "";
                            if (message.packageFqName != null && $Object.hasOwnProperty.call(message, "packageFqName"))
                                object.packageFqName = message.packageFqName;
                            if (message.shortClassName && message.shortClassName.length) {
                                object.shortClassName = $Array(message.shortClassName.length);
                                for (let j = 0; j < message.shortClassName.length; ++j)
                                    object.shortClassName[j] = message.shortClassName[j];
                            }
                            if (message.multifileFacadeShortNameId && message.multifileFacadeShortNameId.length) {
                                object.multifileFacadeShortNameId = $Array(message.multifileFacadeShortNameId.length);
                                for (let j = 0; j < message.multifileFacadeShortNameId.length; ++j)
                                    object.multifileFacadeShortNameId[j] = message.multifileFacadeShortNameId[j];
                            }
                            if (message.multifileFacadeShortName && message.multifileFacadeShortName.length) {
                                object.multifileFacadeShortName = $Array(message.multifileFacadeShortName.length);
                                for (let j = 0; j < message.multifileFacadeShortName.length; ++j)
                                    object.multifileFacadeShortName[j] = message.multifileFacadeShortName[j];
                            }
                            if (message.classWithJvmPackageNameShortName && message.classWithJvmPackageNameShortName.length) {
                                object.classWithJvmPackageNameShortName = $Array(message.classWithJvmPackageNameShortName.length);
                                for (let j = 0; j < message.classWithJvmPackageNameShortName.length; ++j)
                                    object.classWithJvmPackageNameShortName[j] = message.classWithJvmPackageNameShortName[j];
                            }
                            if (message.classWithJvmPackageNamePackageId && message.classWithJvmPackageNamePackageId.length) {
                                object.classWithJvmPackageNamePackageId = $Array(message.classWithJvmPackageNamePackageId.length);
                                for (let j = 0; j < message.classWithJvmPackageNamePackageId.length; ++j)
                                    object.classWithJvmPackageNamePackageId[j] = message.classWithJvmPackageNamePackageId[j];
                            }
                            if (message.classWithJvmPackageNameMultifileFacadeShortNameId && message.classWithJvmPackageNameMultifileFacadeShortNameId.length) {
                                object.classWithJvmPackageNameMultifileFacadeShortNameId = $Array(message.classWithJvmPackageNameMultifileFacadeShortNameId.length);
                                for (let j = 0; j < message.classWithJvmPackageNameMultifileFacadeShortNameId.length; ++j)
                                    object.classWithJvmPackageNameMultifileFacadeShortNameId[j] = message.classWithJvmPackageNameMultifileFacadeShortNameId[j];
                            }
                            return object;
                        };

                        /**
                         * Converts this PackageParts to JSON.
                         * @function toJSON
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        PackageParts.prototype.toJSON = function() {
                            return PackageParts.toObject(this, $protobuf.util.toJSONOptions);
                        };

                        /**
                         * Gets the type url for PackageParts
                         * @function getTypeUrl
                         * @memberof org.jetbrains.kotlin.metadata.jvm.PackageParts
                         * @static
                         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns {string} The type url
                         */
                        PackageParts.getTypeUrl = function(prefix) {
                            if (prefix === $undefined)
                                prefix = "type.googleapis.com";
                            return prefix + "/org.jetbrains.kotlin.metadata.jvm.PackageParts";
                        };

                        return PackageParts;
                    })();

                    return jvm;
                })();

                metadata.StringTable = (function() {

                    /**
                     * Properties of a StringTable.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.StringTable.$Properties
                     * @property {Array.<string>|null} [string] StringTable string
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a StringTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IStringTable
                     * @augments org.jetbrains.kotlin.metadata.StringTable.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.StringTable.$Properties instead.
                     */

                    /**
                     * Shape of a StringTable.
                     * @typedef {org.jetbrains.kotlin.metadata.StringTable.$Properties} org.jetbrains.kotlin.metadata.StringTable.$Shape
                     */

                    /**
                     * Constructs a new StringTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a StringTable.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.StringTable.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const StringTable = function (properties) {
                        this.string = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * StringTable string.
                     * @member {Array.<string>} string
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @instance
                     */
                    StringTable.prototype.string = $util.emptyArray;

                    /**
                     * Decodes a StringTable message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape} StringTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    StringTable.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.StringTable();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.string && message.string.length))
                                        message.string = [];
                                    message.string.push(reader.string());
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a StringTable message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape} StringTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    StringTable.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a StringTable message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.StringTable} StringTable
                     */
                    StringTable.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.StringTable)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.StringTable: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.StringTable();
                        if (object.string) {
                            if (!$Array.isArray(object.string))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.StringTable.string: array expected");
                            message.string = $Array(object.string.length);
                            for (let i = 0; i < object.string.length; ++i)
                                message.string[i] = $String(object.string[i]);
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a StringTable message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.StringTable} message StringTable
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    StringTable.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.string = [];
                        if (message.string && message.string.length) {
                            object.string = $Array(message.string.length);
                            for (let j = 0; j < message.string.length; ++j)
                                object.string[j] = message.string[j];
                        }
                        return object;
                    };

                    /**
                     * Converts this StringTable to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    StringTable.prototype.toJSON = function() {
                        return StringTable.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for StringTable
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.StringTable
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    StringTable.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.StringTable";
                    };

                    return StringTable;
                })();

                metadata.QualifiedNameTable = (function() {

                    /**
                     * Properties of a QualifiedNameTable.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties>|null} [qualifiedName] QualifiedNameTable qualifiedName
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a QualifiedNameTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IQualifiedNameTable
                     * @augments org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties instead.
                     */

                    /**
                     * Shape of a QualifiedNameTable.
                     * @typedef {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties} org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape
                     */

                    /**
                     * Constructs a new QualifiedNameTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a QualifiedNameTable.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const QualifiedNameTable = function (properties) {
                        this.qualifiedName = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * QualifiedNameTable qualifiedName.
                     * @member {Array.<org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties>} qualifiedName
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @instance
                     */
                    QualifiedNameTable.prototype.qualifiedName = $util.emptyArray;

                    /**
                     * Decodes a QualifiedNameTable message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape} QualifiedNameTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    QualifiedNameTable.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.QualifiedNameTable();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.qualifiedName && message.qualifiedName.length))
                                        message.qualifiedName = [];
                                    message.qualifiedName.push($root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a QualifiedNameTable message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape} QualifiedNameTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    QualifiedNameTable.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a QualifiedNameTable message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable} QualifiedNameTable
                     */
                    QualifiedNameTable.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.QualifiedNameTable)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.QualifiedNameTable: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.QualifiedNameTable();
                        if (object.qualifiedName) {
                            if (!$Array.isArray(object.qualifiedName))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.QualifiedNameTable.qualifiedName: array expected");
                            message.qualifiedName = $Array(object.qualifiedName.length);
                            for (let i = 0; i < object.qualifiedName.length; ++i) {
                                if (!$util.isObject(object.qualifiedName[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.QualifiedNameTable.qualifiedName: object expected");
                                message.qualifiedName[i] = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.fromObject(object.qualifiedName[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a QualifiedNameTable message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.QualifiedNameTable} message QualifiedNameTable
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    QualifiedNameTable.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.qualifiedName = [];
                        if (message.qualifiedName && message.qualifiedName.length) {
                            object.qualifiedName = $Array(message.qualifiedName.length);
                            for (let j = 0; j < message.qualifiedName.length; ++j)
                                object.qualifiedName[j] = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.toObject(message.qualifiedName[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this QualifiedNameTable to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    QualifiedNameTable.prototype.toJSON = function() {
                        return QualifiedNameTable.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for QualifiedNameTable
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    QualifiedNameTable.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.QualifiedNameTable";
                    };

                    QualifiedNameTable.QualifiedName = (function() {

                        /**
                         * Properties of a QualifiedName.
                         * @typedef {Object} org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties
                         * @property {number|null} [parentQualifiedName] QualifiedName parentQualifiedName
                         * @property {number} shortName QualifiedName shortName
                         * @property {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind|null} [kind] QualifiedName kind
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */

                        /**
                         * Properties of a QualifiedName.
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                         * @interface IQualifiedName
                         * @augments org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties
                         * @deprecated Use org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties instead.
                         */

                        /**
                         * Shape of a QualifiedName.
                         * @typedef {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties} org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape
                         */

                        /**
                         * Constructs a new QualifiedName.
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable
                         * @classdesc Represents a QualifiedName.
                         * @constructor
                         * @param {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties=} [properties] Properties to set
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */
                        const QualifiedName = function (properties) {
                            if (properties)
                                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                        this[keys[i]] = properties[keys[i]];
                        };

                        /**
                         * QualifiedName parentQualifiedName.
                         * @member {number} parentQualifiedName
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @instance
                         */
                        QualifiedName.prototype.parentQualifiedName = -1;

                        /**
                         * QualifiedName shortName.
                         * @member {number} shortName
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @instance
                         */
                        QualifiedName.prototype.shortName = 0;

                        /**
                         * QualifiedName kind.
                         * @member {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind} kind
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @instance
                         */
                        QualifiedName.prototype.kind = 1;

                        /**
                         * Decodes a QualifiedName message from the specified reader or buffer.
                         * @function decode
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape} QualifiedName
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        QualifiedName.decode = function (reader, length, _end, _depth, _target) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $Reader.recursionLimit)
                                throw $Error("max depth exceeded");
                            let end, message, value;
                            if (length === $undefined)
                                end = reader.len;
                            else {
                                end = reader.pos + length;
                                if (end > reader.len)
                                    throw $RangeError("index out of range");
                                length = reader.len;
                                reader.len = end;
                            }
                            message = _target || new $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName();
                            while (reader.pos < end) {
                                let start = reader.pos;
                                let tag = reader.tag();
                                if (tag === _end) {
                                    _end = $undefined;
                                    break;
                                }
                                let wireType = tag & 7;
                                switch (tag >>>= 3) {
                                case 1: {
                                        if (wireType !== 0)
                                            break;
                                        message.parentQualifiedName = reader.int32();
                                        continue;
                                    }
                                case 2: {
                                        if (wireType !== 0)
                                            break;
                                        message.shortName = reader.int32();
                                        continue;
                                    }
                                case 3: {
                                        if (wireType !== 0)
                                            break;
                                        value = reader.int32();
                                        if ($root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind[value] !== $undefined)
                                            message.kind = value;
                                        else if (!reader.discardUnknown) {
                                            $util.makeProp(message, "$unknowns", false);
                                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                        }
                                        continue;
                                    }
                                }
                                reader.skipType(wireType, _depth, tag);
                                if (!reader.discardUnknown) {
                                    $util.makeProp(message, "$unknowns", false);
                                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                }
                            }
                            if (length !== $undefined) {
                                if (reader.pos !== end)
                                    throw $RangeError("index out of range");
                                reader.len = length;
                            }
                            if (_end !== $undefined)
                                throw $Error("missing end group");
                            if (!$Object.hasOwnProperty.call(message, "shortName"))
                                throw $util.ProtocolError("missing required 'shortName'", { instance: message });
                            return message;
                        };

                        /**
                         * Decodes a QualifiedName message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape} QualifiedName
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        QualifiedName.decodeDelimited = function(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.size());
                        };

                        /**
                         * Creates a QualifiedName message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName} QualifiedName
                         */
                        QualifiedName.fromObject = function (object, _depth) {
                            if (object instanceof $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName)
                                return object;
                            if (!$util.isObject(object))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName: object expected");
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let message = new $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName();
                            if (object.parentQualifiedName != null)
                                message.parentQualifiedName = object.parentQualifiedName | 0;
                            if (object.shortName != null)
                                message.shortName = object.shortName | 0;
                            switch (object.kind) {
                            case "CLASS":
                            case 0:
                                message.kind = 0;
                                break;
                            case "PACKAGE":
                            case 1:
                                message.kind = 1;
                                break;
                            case "LOCAL":
                            case 2:
                                message.kind = 2;
                                break;
                            default:
                            }
                            return message;
                        };

                        /**
                         * Creates a plain object from a QualifiedName message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @static
                         * @param {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName} message QualifiedName
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        QualifiedName.toObject = function (message, options, _depth) {
                            if (!options)
                                options = {};
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let object = {};
                            if (options.defaults) {
                                object.parentQualifiedName = -1;
                                object.shortName = 0;
                                object.kind = options.enums === $String ? "PACKAGE" : 1;
                            }
                            if (message.parentQualifiedName != null && $Object.hasOwnProperty.call(message, "parentQualifiedName"))
                                object.parentQualifiedName = message.parentQualifiedName;
                            if (message.shortName != null && $Object.hasOwnProperty.call(message, "shortName"))
                                object.shortName = message.shortName;
                            if (message.kind != null && $Object.hasOwnProperty.call(message, "kind"))
                                object.kind = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind[message.kind] === $undefined ? message.kind : $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind[message.kind] : message.kind;
                            return object;
                        };

                        /**
                         * Converts this QualifiedName to JSON.
                         * @function toJSON
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        QualifiedName.prototype.toJSON = function() {
                            return QualifiedName.toObject(this, $protobuf.util.toJSONOptions);
                        };

                        /**
                         * Gets the type url for QualifiedName
                         * @function getTypeUrl
                         * @memberof org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName
                         * @static
                         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns {string} The type url
                         */
                        QualifiedName.getTypeUrl = function(prefix) {
                            if (prefix === $undefined)
                                prefix = "type.googleapis.com";
                            return prefix + "/org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName";
                        };

                        /**
                         * Kind enum.
                         * @name org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind
                         * @enum {number}
                         * @property {number} CLASS=0 CLASS value
                         * @property {number} PACKAGE=1 PACKAGE value
                         * @property {number} LOCAL=2 LOCAL value
                         */
                        QualifiedName.Kind = (function() {
                            const valuesById = $Object.create(null), values = $Object.create(valuesById);
                            values[valuesById[0] = "CLASS"] = 0;
                            values[valuesById[1] = "PACKAGE"] = 1;
                            values[valuesById[2] = "LOCAL"] = 2;
                            return values;
                        })();

                        return QualifiedName;
                    })();

                    return QualifiedNameTable;
                })();

                metadata.Annotation = (function() {

                    /**
                     * Properties of an Annotation.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Annotation.$Properties
                     * @property {number} id Annotation id
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties>|null} [argument] Annotation argument
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of an Annotation.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IAnnotation
                     * @augments org.jetbrains.kotlin.metadata.Annotation.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.$Properties instead.
                     */

                    /**
                     * Shape of an Annotation.
                     * @typedef {org.jetbrains.kotlin.metadata.Annotation.$Properties} org.jetbrains.kotlin.metadata.Annotation.$Shape
                     */

                    /**
                     * Constructs a new Annotation.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents an Annotation.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Annotation.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Annotation = function (properties) {
                        this.argument = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Annotation id.
                     * @member {number} id
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @instance
                     */
                    Annotation.prototype.id = 0;

                    /**
                     * Annotation argument.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties>} argument
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @instance
                     */
                    Annotation.prototype.argument = $util.emptyArray;

                    /**
                     * Decodes an Annotation message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape} Annotation
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Annotation.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Annotation();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.id = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.argument && message.argument.length))
                                        message.argument = [];
                                    message.argument.push($root.org.jetbrains.kotlin.metadata.Annotation.Argument.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "id"))
                            throw $util.ProtocolError("missing required 'id'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes an Annotation message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape} Annotation
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Annotation.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates an Annotation message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Annotation} Annotation
                     */
                    Annotation.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Annotation)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Annotation();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.argument) {
                            if (!$Array.isArray(object.argument))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.argument: array expected");
                            message.argument = $Array(object.argument.length);
                            for (let i = 0; i < object.argument.length; ++i) {
                                if (!$util.isObject(object.argument[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.argument: object expected");
                                message.argument[i] = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.fromObject(object.argument[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from an Annotation message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Annotation} message Annotation
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Annotation.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.argument = [];
                        if (options.defaults)
                            object.id = 0;
                        if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                            object.id = message.id;
                        if (message.argument && message.argument.length) {
                            object.argument = $Array(message.argument.length);
                            for (let j = 0; j < message.argument.length; ++j)
                                object.argument[j] = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.toObject(message.argument[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Annotation to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Annotation.prototype.toJSON = function() {
                        return Annotation.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Annotation
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Annotation
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Annotation.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Annotation";
                    };

                    Annotation.Argument = (function() {

                        /**
                         * Properties of an Argument.
                         * @typedef {Object} org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties
                         * @property {number} nameId Argument nameId
                         * @property {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties} value Argument value
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */

                        /**
                         * Properties of an Argument.
                         * @memberof org.jetbrains.kotlin.metadata.Annotation
                         * @interface IArgument
                         * @augments org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties
                         * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties instead.
                         */

                        /**
                         * Shape of an Argument.
                         * @typedef {org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties} org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape
                         */

                        /**
                         * Constructs a new Argument.
                         * @memberof org.jetbrains.kotlin.metadata.Annotation
                         * @classdesc Represents an Argument.
                         * @constructor
                         * @param {org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties=} [properties] Properties to set
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */
                        const Argument = function (properties) {
                            if (properties)
                                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                        this[keys[i]] = properties[keys[i]];
                        };

                        /**
                         * Argument nameId.
                         * @member {number} nameId
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @instance
                         */
                        Argument.prototype.nameId = 0;

                        /**
                         * Argument value.
                         * @member {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties} value
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @instance
                         */
                        Argument.prototype.value = null;

                        /**
                         * Decodes an Argument message from the specified reader or buffer.
                         * @function decode
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Argument.decode = function (reader, length, _end, _depth, _target) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $Reader.recursionLimit)
                                throw $Error("max depth exceeded");
                            let end, message;
                            if (length === $undefined)
                                end = reader.len;
                            else {
                                end = reader.pos + length;
                                if (end > reader.len)
                                    throw $RangeError("index out of range");
                                length = reader.len;
                                reader.len = end;
                            }
                            message = _target || new $root.org.jetbrains.kotlin.metadata.Annotation.Argument();
                            while (reader.pos < end) {
                                let start = reader.pos;
                                let tag = reader.tag();
                                if (tag === _end) {
                                    _end = $undefined;
                                    break;
                                }
                                let wireType = tag & 7;
                                switch (tag >>>= 3) {
                                case 1: {
                                        if (wireType !== 0)
                                            break;
                                        message.nameId = reader.int32();
                                        continue;
                                    }
                                case 2: {
                                        if (wireType !== 2)
                                            break;
                                        message.value = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.decode(reader, reader.size(), $undefined, _depth + 1, message.value);
                                        continue;
                                    }
                                }
                                reader.skipType(wireType, _depth, tag);
                                if (!reader.discardUnknown) {
                                    $util.makeProp(message, "$unknowns", false);
                                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                }
                            }
                            if (length !== $undefined) {
                                if (reader.pos !== end)
                                    throw $RangeError("index out of range");
                                reader.len = length;
                            }
                            if (_end !== $undefined)
                                throw $Error("missing end group");
                            if (!$Object.hasOwnProperty.call(message, "nameId"))
                                throw $util.ProtocolError("missing required 'nameId'", { instance: message });
                            if (!$Object.hasOwnProperty.call(message, "value"))
                                throw $util.ProtocolError("missing required 'value'", { instance: message });
                            return message;
                        };

                        /**
                         * Decodes an Argument message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Argument.decodeDelimited = function(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.size());
                        };

                        /**
                         * Creates an Argument message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument} Argument
                         */
                        Argument.fromObject = function (object, _depth) {
                            if (object instanceof $root.org.jetbrains.kotlin.metadata.Annotation.Argument)
                                return object;
                            if (!$util.isObject(object))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument: object expected");
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let message = new $root.org.jetbrains.kotlin.metadata.Annotation.Argument();
                            if (object.nameId != null)
                                message.nameId = object.nameId | 0;
                            if (object.value != null) {
                                if (!$util.isObject(object.value))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument.value: object expected");
                                message.value = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.fromObject(object.value, _depth + 1);
                            }
                            return message;
                        };

                        /**
                         * Creates a plain object from an Argument message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @static
                         * @param {org.jetbrains.kotlin.metadata.Annotation.Argument} message Argument
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        Argument.toObject = function (message, options, _depth) {
                            if (!options)
                                options = {};
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let object = {};
                            if (options.defaults) {
                                object.nameId = 0;
                                object.value = null;
                            }
                            if (message.nameId != null && $Object.hasOwnProperty.call(message, "nameId"))
                                object.nameId = message.nameId;
                            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                                object.value = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.toObject(message.value, options, _depth + 1);
                            return object;
                        };

                        /**
                         * Converts this Argument to JSON.
                         * @function toJSON
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        Argument.prototype.toJSON = function() {
                            return Argument.toObject(this, $protobuf.util.toJSONOptions);
                        };

                        /**
                         * Gets the type url for Argument
                         * @function getTypeUrl
                         * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                         * @static
                         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns {string} The type url
                         */
                        Argument.getTypeUrl = function(prefix) {
                            if (prefix === $undefined)
                                prefix = "type.googleapis.com";
                            return prefix + "/org.jetbrains.kotlin.metadata.Annotation.Argument";
                        };

                        Argument.Value = (function() {

                            /**
                             * Properties of a Value.
                             * @typedef {Object} org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties
                             * @property {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type|null} [type] Value type
                             * @property {number|Long|null} [intValue] Value intValue
                             * @property {number|null} [floatValue] Value floatValue
                             * @property {number|null} [doubleValue] Value doubleValue
                             * @property {number|null} [stringValue] Value stringValue
                             * @property {number|null} [classId] Value classId
                             * @property {number|null} [enumValueId] Value enumValueId
                             * @property {org.jetbrains.kotlin.metadata.Annotation.$Properties|null} [annotation] Value annotation
                             * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties>|null} [arrayElement] Value arrayElement
                             * @property {number|null} [arrayDimensionCount] Value arrayDimensionCount
                             * @property {number|null} [flags] Value flags
                             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                             */

                            /**
                             * Properties of a Value.
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                             * @interface IValue
                             * @augments org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties
                             * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties instead.
                             */

                            /**
                             * Shape of a Value.
                             * @typedef {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties} org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape
                             */

                            /**
                             * Constructs a new Value.
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument
                             * @classdesc Represents a Value.
                             * @constructor
                             * @param {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties=} [properties] Properties to set
                             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                             */
                            const Value = function (properties) {
                                this.arrayElement = [];
                                if (properties)
                                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                            this[keys[i]] = properties[keys[i]];
                            };

                            /**
                             * Value type.
                             * @member {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type} type
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.type = 0;

                            /**
                             * Value intValue.
                             * @member {number|Long} intValue
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.intValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

                            /**
                             * Value floatValue.
                             * @member {number} floatValue
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.floatValue = 0;

                            /**
                             * Value doubleValue.
                             * @member {number} doubleValue
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.doubleValue = 0;

                            /**
                             * Value stringValue.
                             * @member {number} stringValue
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.stringValue = 0;

                            /**
                             * Value classId.
                             * @member {number} classId
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.classId = 0;

                            /**
                             * Value enumValueId.
                             * @member {number} enumValueId
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.enumValueId = 0;

                            /**
                             * Value annotation.
                             * @member {org.jetbrains.kotlin.metadata.Annotation.$Properties|null|undefined} annotation
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.annotation = null;

                            /**
                             * Value arrayElement.
                             * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties>} arrayElement
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.arrayElement = $util.emptyArray;

                            /**
                             * Value arrayDimensionCount.
                             * @member {number} arrayDimensionCount
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.arrayDimensionCount = 0;

                            /**
                             * Value flags.
                             * @member {number} flags
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             */
                            Value.prototype.flags = 0;

                            /**
                             * Decodes a Value message from the specified reader or buffer.
                             * @function decode
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @static
                             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                             * @param {number} [length] Message length if known beforehand
                             * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape} Value
                             * @throws {Error} If the payload is not a reader or valid buffer
                             * @throws {$protobuf.util.ProtocolError} If required fields are missing
                             */
                            Value.decode = function (reader, length, _end, _depth, _target) {
                                if (!(reader instanceof $Reader))
                                    reader = $Reader.create(reader);
                                if (_depth === $undefined)
                                    _depth = 0;
                                if (_depth > $Reader.recursionLimit)
                                    throw $Error("max depth exceeded");
                                let end, message, value;
                                if (length === $undefined)
                                    end = reader.len;
                                else {
                                    end = reader.pos + length;
                                    if (end > reader.len)
                                        throw $RangeError("index out of range");
                                    length = reader.len;
                                    reader.len = end;
                                }
                                message = _target || new $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value();
                                while (reader.pos < end) {
                                    let start = reader.pos;
                                    let tag = reader.tag();
                                    if (tag === _end) {
                                        _end = $undefined;
                                        break;
                                    }
                                    let wireType = tag & 7;
                                    switch (tag >>>= 3) {
                                    case 1: {
                                            if (wireType !== 0)
                                                break;
                                            value = reader.int32();
                                            if ($root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type[value] !== $undefined)
                                                message.type = value;
                                            else if (!reader.discardUnknown) {
                                                $util.makeProp(message, "$unknowns", false);
                                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                            }
                                            continue;
                                        }
                                    case 2: {
                                            if (wireType !== 0)
                                                break;
                                            message.intValue = reader.sint64();
                                            continue;
                                        }
                                    case 3: {
                                            if (wireType !== 5)
                                                break;
                                            message.floatValue = reader.float();
                                            continue;
                                        }
                                    case 4: {
                                            if (wireType !== 1)
                                                break;
                                            message.doubleValue = reader.double();
                                            continue;
                                        }
                                    case 5: {
                                            if (wireType !== 0)
                                                break;
                                            message.stringValue = reader.int32();
                                            continue;
                                        }
                                    case 6: {
                                            if (wireType !== 0)
                                                break;
                                            message.classId = reader.int32();
                                            continue;
                                        }
                                    case 7: {
                                            if (wireType !== 0)
                                                break;
                                            message.enumValueId = reader.int32();
                                            continue;
                                        }
                                    case 8: {
                                            if (wireType !== 2)
                                                break;
                                            message.annotation = $root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1, message.annotation);
                                            continue;
                                        }
                                    case 9: {
                                            if (wireType !== 2)
                                                break;
                                            if (!(message.arrayElement && message.arrayElement.length))
                                                message.arrayElement = [];
                                            message.arrayElement.push($root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.decode(reader, reader.size(), $undefined, _depth + 1));
                                            continue;
                                        }
                                    case 11: {
                                            if (wireType !== 0)
                                                break;
                                            message.arrayDimensionCount = reader.int32();
                                            continue;
                                        }
                                    case 10: {
                                            if (wireType !== 0)
                                                break;
                                            message.flags = reader.int32();
                                            continue;
                                        }
                                    }
                                    reader.skipType(wireType, _depth, tag);
                                    if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                }
                                if (length !== $undefined) {
                                    if (reader.pos !== end)
                                        throw $RangeError("index out of range");
                                    reader.len = length;
                                }
                                if (_end !== $undefined)
                                    throw $Error("missing end group");
                                return message;
                            };

                            /**
                             * Decodes a Value message from the specified reader or buffer, length delimited.
                             * @function decodeDelimited
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @static
                             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                             * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape} Value
                             * @throws {Error} If the payload is not a reader or valid buffer
                             * @throws {$protobuf.util.ProtocolError} If required fields are missing
                             */
                            Value.decodeDelimited = function(reader) {
                                if (!(reader instanceof $Reader))
                                    reader = new $Reader(reader);
                                return this.decode(reader, reader.size());
                            };

                            /**
                             * Creates a Value message from a plain object. Also converts values to their respective internal types.
                             * @function fromObject
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @static
                             * @param {Object.<string,*>} object Plain object
                             * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument.Value} Value
                             */
                            Value.fromObject = function (object, _depth) {
                                if (object instanceof $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value)
                                    return object;
                                if (!$util.isObject(object))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument.Value: object expected");
                                if (_depth === $undefined)
                                    _depth = 0;
                                if (_depth > $util.recursionLimit)
                                    throw $Error("max depth exceeded");
                                let message = new $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value();
                                switch (object.type) {
                                case "BYTE":
                                case 0:
                                    message.type = 0;
                                    break;
                                case "CHAR":
                                case 1:
                                    message.type = 1;
                                    break;
                                case "SHORT":
                                case 2:
                                    message.type = 2;
                                    break;
                                case "INT":
                                case 3:
                                    message.type = 3;
                                    break;
                                case "LONG":
                                case 4:
                                    message.type = 4;
                                    break;
                                case "FLOAT":
                                case 5:
                                    message.type = 5;
                                    break;
                                case "DOUBLE":
                                case 6:
                                    message.type = 6;
                                    break;
                                case "BOOLEAN":
                                case 7:
                                    message.type = 7;
                                    break;
                                case "STRING":
                                case 8:
                                    message.type = 8;
                                    break;
                                case "CLASS":
                                case 9:
                                    message.type = 9;
                                    break;
                                case "ENUM":
                                case 10:
                                    message.type = 10;
                                    break;
                                case "ANNOTATION":
                                case 11:
                                    message.type = 11;
                                    break;
                                case "ARRAY":
                                case 12:
                                    message.type = 12;
                                    break;
                                default:
                                }
                                if (object.intValue != null)
                                    if ($util.Long)
                                        message.intValue = $util.Long.fromValue(object.intValue, false);
                                    else if (typeof object.intValue === "string")
                                        message.intValue = $parseInt(object.intValue, 10);
                                    else if (typeof object.intValue === "number")
                                        message.intValue = object.intValue;
                                    else if (typeof object.intValue === "object")
                                        message.intValue = new $util.LongBits(object.intValue.low >>> 0, object.intValue.high >>> 0).toNumber();
                                if (object.floatValue != null)
                                    message.floatValue = $Number(object.floatValue);
                                if (object.doubleValue != null)
                                    message.doubleValue = $Number(object.doubleValue);
                                if (object.stringValue != null)
                                    message.stringValue = object.stringValue | 0;
                                if (object.classId != null)
                                    message.classId = object.classId | 0;
                                if (object.enumValueId != null)
                                    message.enumValueId = object.enumValueId | 0;
                                if (object.annotation != null) {
                                    if (!$util.isObject(object.annotation))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument.Value.annotation: object expected");
                                    message.annotation = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation, _depth + 1);
                                }
                                if (object.arrayElement) {
                                    if (!$Array.isArray(object.arrayElement))
                                        throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument.Value.arrayElement: array expected");
                                    message.arrayElement = $Array(object.arrayElement.length);
                                    for (let i = 0; i < object.arrayElement.length; ++i) {
                                        if (!$util.isObject(object.arrayElement[i]))
                                            throw $TypeError(".org.jetbrains.kotlin.metadata.Annotation.Argument.Value.arrayElement: object expected");
                                        message.arrayElement[i] = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.fromObject(object.arrayElement[i], _depth + 1);
                                    }
                                }
                                if (object.arrayDimensionCount != null)
                                    message.arrayDimensionCount = object.arrayDimensionCount | 0;
                                if (object.flags != null)
                                    message.flags = object.flags | 0;
                                return message;
                            };

                            /**
                             * Creates a plain object from a Value message. Also converts values to other types if specified.
                             * @function toObject
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @static
                             * @param {org.jetbrains.kotlin.metadata.Annotation.Argument.Value} message Value
                             * @param {$protobuf.IConversionOptions} [options] Conversion options
                             * @returns {Object.<string,*>} Plain object
                             */
                            Value.toObject = function (message, options, _depth) {
                                if (!options)
                                    options = {};
                                if (_depth === $undefined)
                                    _depth = 0;
                                if (_depth > $util.recursionLimit)
                                    throw $Error("max depth exceeded");
                                let object = {};
                                if (options.arrays || options.defaults)
                                    object.arrayElement = [];
                                if (options.defaults) {
                                    object.type = options.enums === $String ? "BYTE" : 0;
                                    if ($util.Long) {
                                        let long = new $util.Long(0, 0, false);
                                        object.intValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                                    } else
                                        object.intValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                                    object.floatValue = 0;
                                    object.doubleValue = 0;
                                    object.stringValue = 0;
                                    object.classId = 0;
                                    object.enumValueId = 0;
                                    object.annotation = null;
                                    object.flags = 0;
                                    object.arrayDimensionCount = 0;
                                }
                                if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                                    object.type = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type[message.type] === $undefined ? message.type : $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type[message.type] : message.type;
                                if (message.intValue != null && $Object.hasOwnProperty.call(message, "intValue"))
                                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                                        object.intValue = typeof message.intValue === "number" ? $BigInt(message.intValue) : $util.Long.fromBits(message.intValue.low >>> 0, message.intValue.high >>> 0, false).toBigInt();
                                    else if (typeof message.intValue === "number")
                                        object.intValue = options.longs === $String ? $String(message.intValue) : message.intValue;
                                    else
                                        object.intValue = options.longs === $String ? $util.Long.prototype.toString.call(message.intValue) : options.longs === $Number ? new $util.LongBits(message.intValue.low >>> 0, message.intValue.high >>> 0).toNumber() : message.intValue;
                                if (message.floatValue != null && $Object.hasOwnProperty.call(message, "floatValue"))
                                    object.floatValue = options.json && !$isFinite(message.floatValue) ? $String(message.floatValue) : message.floatValue;
                                if (message.doubleValue != null && $Object.hasOwnProperty.call(message, "doubleValue"))
                                    object.doubleValue = options.json && !$isFinite(message.doubleValue) ? $String(message.doubleValue) : message.doubleValue;
                                if (message.stringValue != null && $Object.hasOwnProperty.call(message, "stringValue"))
                                    object.stringValue = message.stringValue;
                                if (message.classId != null && $Object.hasOwnProperty.call(message, "classId"))
                                    object.classId = message.classId;
                                if (message.enumValueId != null && $Object.hasOwnProperty.call(message, "enumValueId"))
                                    object.enumValueId = message.enumValueId;
                                if (message.annotation != null && $Object.hasOwnProperty.call(message, "annotation"))
                                    object.annotation = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation, options, _depth + 1);
                                if (message.arrayElement && message.arrayElement.length) {
                                    object.arrayElement = $Array(message.arrayElement.length);
                                    for (let j = 0; j < message.arrayElement.length; ++j)
                                        object.arrayElement[j] = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.toObject(message.arrayElement[j], options, _depth + 1);
                                }
                                if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                                    object.flags = message.flags;
                                if (message.arrayDimensionCount != null && $Object.hasOwnProperty.call(message, "arrayDimensionCount"))
                                    object.arrayDimensionCount = message.arrayDimensionCount;
                                return object;
                            };

                            /**
                             * Converts this Value to JSON.
                             * @function toJSON
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @instance
                             * @returns {Object.<string,*>} JSON object
                             */
                            Value.prototype.toJSON = function() {
                                return Value.toObject(this, $protobuf.util.toJSONOptions);
                            };

                            /**
                             * Gets the type url for Value
                             * @function getTypeUrl
                             * @memberof org.jetbrains.kotlin.metadata.Annotation.Argument.Value
                             * @static
                             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                             * @returns {string} The type url
                             */
                            Value.getTypeUrl = function(prefix) {
                                if (prefix === $undefined)
                                    prefix = "type.googleapis.com";
                                return prefix + "/org.jetbrains.kotlin.metadata.Annotation.Argument.Value";
                            };

                            /**
                             * Type enum.
                             * @name org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type
                             * @enum {number}
                             * @property {number} BYTE=0 BYTE value
                             * @property {number} CHAR=1 CHAR value
                             * @property {number} SHORT=2 SHORT value
                             * @property {number} INT=3 INT value
                             * @property {number} LONG=4 LONG value
                             * @property {number} FLOAT=5 FLOAT value
                             * @property {number} DOUBLE=6 DOUBLE value
                             * @property {number} BOOLEAN=7 BOOLEAN value
                             * @property {number} STRING=8 STRING value
                             * @property {number} CLASS=9 CLASS value
                             * @property {number} ENUM=10 ENUM value
                             * @property {number} ANNOTATION=11 ANNOTATION value
                             * @property {number} ARRAY=12 ARRAY value
                             */
                            Value.Type = (function() {
                                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                                values[valuesById[0] = "BYTE"] = 0;
                                values[valuesById[1] = "CHAR"] = 1;
                                values[valuesById[2] = "SHORT"] = 2;
                                values[valuesById[3] = "INT"] = 3;
                                values[valuesById[4] = "LONG"] = 4;
                                values[valuesById[5] = "FLOAT"] = 5;
                                values[valuesById[6] = "DOUBLE"] = 6;
                                values[valuesById[7] = "BOOLEAN"] = 7;
                                values[valuesById[8] = "STRING"] = 8;
                                values[valuesById[9] = "CLASS"] = 9;
                                values[valuesById[10] = "ENUM"] = 10;
                                values[valuesById[11] = "ANNOTATION"] = 11;
                                values[valuesById[12] = "ARRAY"] = 12;
                                return values;
                            })();

                            return Value;
                        })();

                        return Argument;
                    })();

                    return Annotation;
                })();

                metadata.Type = (function() {

                    /**
                     * Properties of a Type.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Type.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.Argument.$Properties>|null} [argument] Type argument
                     * @property {boolean|null} [nullable] Type nullable
                     * @property {number|null} [flexibleTypeCapabilitiesId] Type flexibleTypeCapabilitiesId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [flexibleUpperBound] Type flexibleUpperBound
                     * @property {number|null} [flexibleUpperBoundId] Type flexibleUpperBoundId
                     * @property {number|null} [className] Type className
                     * @property {number|null} [typeParameter] Type typeParameter
                     * @property {number|null} [typeParameterName] Type typeParameterName
                     * @property {number|null} [typeAliasName] Type typeAliasName
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [outerType] Type outerType
                     * @property {number|null} [outerTypeId] Type outerTypeId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [abbreviatedType] Type abbreviatedType
                     * @property {number|null} [abbreviatedTypeId] Type abbreviatedTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [richError] Type richError
                     * @property {Array.<number>|null} [richErrorId] Type richErrorId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [unionTypeAnnotation] Type unionTypeAnnotation
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [unionAbbreviatedType] Type unionAbbreviatedType
                     * @property {number|null} [unionAbbreviatedTypeId] Type unionAbbreviatedTypeId
                     * @property {number|null} [flags] Type flags
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Type annotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Type.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IType
                     * @augments org.jetbrains.kotlin.metadata.Type.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Type.$Properties instead.
                     */

                    /**
                     * Shape of a Type.
                     * @typedef {org.jetbrains.kotlin.metadata.Type.$Properties} org.jetbrains.kotlin.metadata.Type.$Shape
                     */

                    /**
                     * Constructs a new Type.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Type.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Type.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Type = function (properties) {
                        this.argument = [];
                        this.richError = [];
                        this.richErrorId = [];
                        this.unionTypeAnnotation = [];
                        this.annotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Type argument.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.Argument.$Properties>} argument
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.argument = $util.emptyArray;

                    /**
                     * Type nullable.
                     * @member {boolean} nullable
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.nullable = false;

                    /**
                     * Type flexibleTypeCapabilitiesId.
                     * @member {number} flexibleTypeCapabilitiesId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.flexibleTypeCapabilitiesId = 0;

                    /**
                     * Type flexibleUpperBound.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} flexibleUpperBound
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.flexibleUpperBound = null;

                    /**
                     * Type flexibleUpperBoundId.
                     * @member {number} flexibleUpperBoundId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.flexibleUpperBoundId = 0;

                    /**
                     * Type className.
                     * @member {number} className
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.className = 0;

                    /**
                     * Type typeParameter.
                     * @member {number} typeParameter
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.typeParameter = 0;

                    /**
                     * Type typeParameterName.
                     * @member {number} typeParameterName
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.typeParameterName = 0;

                    /**
                     * Type typeAliasName.
                     * @member {number} typeAliasName
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.typeAliasName = 0;

                    /**
                     * Type outerType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} outerType
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.outerType = null;

                    /**
                     * Type outerTypeId.
                     * @member {number} outerTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.outerTypeId = 0;

                    /**
                     * Type abbreviatedType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} abbreviatedType
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.abbreviatedType = null;

                    /**
                     * Type abbreviatedTypeId.
                     * @member {number} abbreviatedTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.abbreviatedTypeId = 0;

                    /**
                     * Type richError.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} richError
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.richError = $util.emptyArray;

                    /**
                     * Type richErrorId.
                     * @member {Array.<number>} richErrorId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.richErrorId = $util.emptyArray;

                    /**
                     * Type unionTypeAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} unionTypeAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.unionTypeAnnotation = $util.emptyArray;

                    /**
                     * Type unionAbbreviatedType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} unionAbbreviatedType
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.unionAbbreviatedType = null;

                    /**
                     * Type unionAbbreviatedTypeId.
                     * @member {number} unionAbbreviatedTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.unionAbbreviatedTypeId = 0;

                    /**
                     * Type flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.flags = 0;

                    /**
                     * Type annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     */
                    Type.prototype.annotation = $util.emptyArray;

                    /**
                     * Decodes a Type message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape} Type
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Type.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Type();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.argument && message.argument.length))
                                        message.argument = [];
                                    message.argument.push($root.org.jetbrains.kotlin.metadata.Type.Argument.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    message.nullable = reader.bool();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    message.flexibleTypeCapabilitiesId = reader.int32();
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    message.flexibleUpperBound = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.flexibleUpperBound);
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 0)
                                        break;
                                    message.flexibleUpperBoundId = reader.int32();
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 0)
                                        break;
                                    message.className = reader.int32();
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 0)
                                        break;
                                    message.typeParameter = reader.int32();
                                    continue;
                                }
                            case 9: {
                                    if (wireType !== 0)
                                        break;
                                    message.typeParameterName = reader.int32();
                                    continue;
                                }
                            case 12: {
                                    if (wireType !== 0)
                                        break;
                                    message.typeAliasName = reader.int32();
                                    continue;
                                }
                            case 10: {
                                    if (wireType !== 2)
                                        break;
                                    message.outerType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.outerType);
                                    continue;
                                }
                            case 11: {
                                    if (wireType !== 0)
                                        break;
                                    message.outerTypeId = reader.int32();
                                    continue;
                                }
                            case 13: {
                                    if (wireType !== 2)
                                        break;
                                    message.abbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.abbreviatedType);
                                    continue;
                                }
                            case 14: {
                                    if (wireType !== 0)
                                        break;
                                    message.abbreviatedTypeId = reader.int32();
                                    continue;
                                }
                            case 15: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.richError && message.richError.length))
                                        message.richError = [];
                                    message.richError.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 16: {
                                    if (wireType === 2) {
                                        if (!(message.richErrorId && message.richErrorId.length))
                                            message.richErrorId = [];
                                        reader.int32s(message.richErrorId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.richErrorId && message.richErrorId.length))
                                        message.richErrorId = [];
                                    message.richErrorId.push(reader.int32());
                                    continue;
                                }
                            case 17: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.unionTypeAnnotation && message.unionTypeAnnotation.length))
                                        message.unionTypeAnnotation = [];
                                    message.unionTypeAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 18: {
                                    if (wireType !== 2)
                                        break;
                                    message.unionAbbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.unionAbbreviatedType);
                                    continue;
                                }
                            case 19: {
                                    if (wireType !== 0)
                                        break;
                                    message.unionAbbreviatedTypeId = reader.int32();
                                    continue;
                                }
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 100: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a Type message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape} Type
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Type.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Type message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Type} Type
                     */
                    Type.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Type)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Type: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Type();
                        if (object.argument) {
                            if (!$Array.isArray(object.argument))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.argument: array expected");
                            message.argument = $Array(object.argument.length);
                            for (let i = 0; i < object.argument.length; ++i) {
                                if (!$util.isObject(object.argument[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Type.argument: object expected");
                                message.argument[i] = $root.org.jetbrains.kotlin.metadata.Type.Argument.fromObject(object.argument[i], _depth + 1);
                            }
                        }
                        if (object.nullable != null)
                            message.nullable = $Boolean(object.nullable);
                        if (object.flexibleTypeCapabilitiesId != null)
                            message.flexibleTypeCapabilitiesId = object.flexibleTypeCapabilitiesId | 0;
                        if (object.flexibleUpperBound != null) {
                            if (!$util.isObject(object.flexibleUpperBound))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.flexibleUpperBound: object expected");
                            message.flexibleUpperBound = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.flexibleUpperBound, _depth + 1);
                        }
                        if (object.flexibleUpperBoundId != null)
                            message.flexibleUpperBoundId = object.flexibleUpperBoundId | 0;
                        if (object.className != null)
                            message.className = object.className | 0;
                        if (object.typeParameter != null)
                            message.typeParameter = object.typeParameter | 0;
                        if (object.typeParameterName != null)
                            message.typeParameterName = object.typeParameterName | 0;
                        if (object.typeAliasName != null)
                            message.typeAliasName = object.typeAliasName | 0;
                        if (object.outerType != null) {
                            if (!$util.isObject(object.outerType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.outerType: object expected");
                            message.outerType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.outerType, _depth + 1);
                        }
                        if (object.outerTypeId != null)
                            message.outerTypeId = object.outerTypeId | 0;
                        if (object.abbreviatedType != null) {
                            if (!$util.isObject(object.abbreviatedType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.abbreviatedType: object expected");
                            message.abbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.abbreviatedType, _depth + 1);
                        }
                        if (object.abbreviatedTypeId != null)
                            message.abbreviatedTypeId = object.abbreviatedTypeId | 0;
                        if (object.richError) {
                            if (!$Array.isArray(object.richError))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.richError: array expected");
                            message.richError = $Array(object.richError.length);
                            for (let i = 0; i < object.richError.length; ++i) {
                                if (!$util.isObject(object.richError[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Type.richError: object expected");
                                message.richError[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.richError[i], _depth + 1);
                            }
                        }
                        if (object.richErrorId) {
                            if (!$Array.isArray(object.richErrorId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.richErrorId: array expected");
                            message.richErrorId = $Array(object.richErrorId.length);
                            for (let i = 0; i < object.richErrorId.length; ++i)
                                message.richErrorId[i] = object.richErrorId[i] | 0;
                        }
                        if (object.unionTypeAnnotation) {
                            if (!$Array.isArray(object.unionTypeAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.unionTypeAnnotation: array expected");
                            message.unionTypeAnnotation = $Array(object.unionTypeAnnotation.length);
                            for (let i = 0; i < object.unionTypeAnnotation.length; ++i) {
                                if (!$util.isObject(object.unionTypeAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Type.unionTypeAnnotation: object expected");
                                message.unionTypeAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.unionTypeAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.unionAbbreviatedType != null) {
                            if (!$util.isObject(object.unionAbbreviatedType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.unionAbbreviatedType: object expected");
                            message.unionAbbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.unionAbbreviatedType, _depth + 1);
                        }
                        if (object.unionAbbreviatedTypeId != null)
                            message.unionAbbreviatedTypeId = object.unionAbbreviatedTypeId | 0;
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Type.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Type message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Type} message Type
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Type.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.argument = [];
                            object.richError = [];
                            object.richErrorId = [];
                            object.unionTypeAnnotation = [];
                            object.annotation = [];
                        }
                        if (options.defaults) {
                            object.flags = 0;
                            object.nullable = false;
                            object.flexibleTypeCapabilitiesId = 0;
                            object.flexibleUpperBound = null;
                            object.className = 0;
                            object.typeParameter = 0;
                            object.flexibleUpperBoundId = 0;
                            object.typeParameterName = 0;
                            object.outerType = null;
                            object.outerTypeId = 0;
                            object.typeAliasName = 0;
                            object.abbreviatedType = null;
                            object.abbreviatedTypeId = 0;
                            object.unionAbbreviatedType = null;
                            object.unionAbbreviatedTypeId = 0;
                        }
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.argument && message.argument.length) {
                            object.argument = $Array(message.argument.length);
                            for (let j = 0; j < message.argument.length; ++j)
                                object.argument[j] = $root.org.jetbrains.kotlin.metadata.Type.Argument.toObject(message.argument[j], options, _depth + 1);
                        }
                        if (message.nullable != null && $Object.hasOwnProperty.call(message, "nullable"))
                            object.nullable = message.nullable;
                        if (message.flexibleTypeCapabilitiesId != null && $Object.hasOwnProperty.call(message, "flexibleTypeCapabilitiesId"))
                            object.flexibleTypeCapabilitiesId = message.flexibleTypeCapabilitiesId;
                        if (message.flexibleUpperBound != null && $Object.hasOwnProperty.call(message, "flexibleUpperBound"))
                            object.flexibleUpperBound = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.flexibleUpperBound, options, _depth + 1);
                        if (message.className != null && $Object.hasOwnProperty.call(message, "className"))
                            object.className = message.className;
                        if (message.typeParameter != null && $Object.hasOwnProperty.call(message, "typeParameter"))
                            object.typeParameter = message.typeParameter;
                        if (message.flexibleUpperBoundId != null && $Object.hasOwnProperty.call(message, "flexibleUpperBoundId"))
                            object.flexibleUpperBoundId = message.flexibleUpperBoundId;
                        if (message.typeParameterName != null && $Object.hasOwnProperty.call(message, "typeParameterName"))
                            object.typeParameterName = message.typeParameterName;
                        if (message.outerType != null && $Object.hasOwnProperty.call(message, "outerType"))
                            object.outerType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.outerType, options, _depth + 1);
                        if (message.outerTypeId != null && $Object.hasOwnProperty.call(message, "outerTypeId"))
                            object.outerTypeId = message.outerTypeId;
                        if (message.typeAliasName != null && $Object.hasOwnProperty.call(message, "typeAliasName"))
                            object.typeAliasName = message.typeAliasName;
                        if (message.abbreviatedType != null && $Object.hasOwnProperty.call(message, "abbreviatedType"))
                            object.abbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.abbreviatedType, options, _depth + 1);
                        if (message.abbreviatedTypeId != null && $Object.hasOwnProperty.call(message, "abbreviatedTypeId"))
                            object.abbreviatedTypeId = message.abbreviatedTypeId;
                        if (message.richError && message.richError.length) {
                            object.richError = $Array(message.richError.length);
                            for (let j = 0; j < message.richError.length; ++j)
                                object.richError[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.richError[j], options, _depth + 1);
                        }
                        if (message.richErrorId && message.richErrorId.length) {
                            object.richErrorId = $Array(message.richErrorId.length);
                            for (let j = 0; j < message.richErrorId.length; ++j)
                                object.richErrorId[j] = message.richErrorId[j];
                        }
                        if (message.unionTypeAnnotation && message.unionTypeAnnotation.length) {
                            object.unionTypeAnnotation = $Array(message.unionTypeAnnotation.length);
                            for (let j = 0; j < message.unionTypeAnnotation.length; ++j)
                                object.unionTypeAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.unionTypeAnnotation[j], options, _depth + 1);
                        }
                        if (message.unionAbbreviatedType != null && $Object.hasOwnProperty.call(message, "unionAbbreviatedType"))
                            object.unionAbbreviatedType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.unionAbbreviatedType, options, _depth + 1);
                        if (message.unionAbbreviatedTypeId != null && $Object.hasOwnProperty.call(message, "unionAbbreviatedTypeId"))
                            object.unionAbbreviatedTypeId = message.unionAbbreviatedTypeId;
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Type to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Type.prototype.toJSON = function() {
                        return Type.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Type
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Type
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Type.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Type";
                    };

                    Type.Argument = (function() {

                        /**
                         * Properties of an Argument.
                         * @typedef {Object} org.jetbrains.kotlin.metadata.Type.Argument.$Properties
                         * @property {org.jetbrains.kotlin.metadata.Type.Argument.Projection|null} [projection] Argument projection
                         * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [type] Argument type
                         * @property {number|null} [typeId] Argument typeId
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */

                        /**
                         * Properties of an Argument.
                         * @memberof org.jetbrains.kotlin.metadata.Type
                         * @interface IArgument
                         * @augments org.jetbrains.kotlin.metadata.Type.Argument.$Properties
                         * @deprecated Use org.jetbrains.kotlin.metadata.Type.Argument.$Properties instead.
                         */

                        /**
                         * Shape of an Argument.
                         * @typedef {org.jetbrains.kotlin.metadata.Type.Argument.$Properties} org.jetbrains.kotlin.metadata.Type.Argument.$Shape
                         */

                        /**
                         * Constructs a new Argument.
                         * @memberof org.jetbrains.kotlin.metadata.Type
                         * @classdesc Represents an Argument.
                         * @constructor
                         * @param {org.jetbrains.kotlin.metadata.Type.Argument.$Properties=} [properties] Properties to set
                         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                         */
                        const Argument = function (properties) {
                            if (properties)
                                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                        this[keys[i]] = properties[keys[i]];
                        };

                        /**
                         * Argument projection.
                         * @member {org.jetbrains.kotlin.metadata.Type.Argument.Projection} projection
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @instance
                         */
                        Argument.prototype.projection = 2;

                        /**
                         * Argument type.
                         * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} type
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @instance
                         */
                        Argument.prototype.type = null;

                        /**
                         * Argument typeId.
                         * @member {number} typeId
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @instance
                         */
                        Argument.prototype.typeId = 0;

                        /**
                         * Decodes an Argument message from the specified reader or buffer.
                         * @function decode
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Argument.decode = function (reader, length, _end, _depth, _target) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $Reader.recursionLimit)
                                throw $Error("max depth exceeded");
                            let end, message, value;
                            if (length === $undefined)
                                end = reader.len;
                            else {
                                end = reader.pos + length;
                                if (end > reader.len)
                                    throw $RangeError("index out of range");
                                length = reader.len;
                                reader.len = end;
                            }
                            message = _target || new $root.org.jetbrains.kotlin.metadata.Type.Argument();
                            while (reader.pos < end) {
                                let start = reader.pos;
                                let tag = reader.tag();
                                if (tag === _end) {
                                    _end = $undefined;
                                    break;
                                }
                                let wireType = tag & 7;
                                switch (tag >>>= 3) {
                                case 1: {
                                        if (wireType !== 0)
                                            break;
                                        value = reader.int32();
                                        if ($root.org.jetbrains.kotlin.metadata.Type.Argument.Projection[value] !== $undefined)
                                            message.projection = value;
                                        else if (!reader.discardUnknown) {
                                            $util.makeProp(message, "$unknowns", false);
                                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                        }
                                        continue;
                                    }
                                case 2: {
                                        if (wireType !== 2)
                                            break;
                                        message.type = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.type);
                                        continue;
                                    }
                                case 3: {
                                        if (wireType !== 0)
                                            break;
                                        message.typeId = reader.int32();
                                        continue;
                                    }
                                }
                                reader.skipType(wireType, _depth, tag);
                                if (!reader.discardUnknown) {
                                    $util.makeProp(message, "$unknowns", false);
                                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                }
                            }
                            if (length !== $undefined) {
                                if (reader.pos !== end)
                                    throw $RangeError("index out of range");
                                reader.len = length;
                            }
                            if (_end !== $undefined)
                                throw $Error("missing end group");
                            return message;
                        };

                        /**
                         * Decodes an Argument message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        Argument.decodeDelimited = function(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.size());
                        };

                        /**
                         * Creates an Argument message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {org.jetbrains.kotlin.metadata.Type.Argument} Argument
                         */
                        Argument.fromObject = function (object, _depth) {
                            if (object instanceof $root.org.jetbrains.kotlin.metadata.Type.Argument)
                                return object;
                            if (!$util.isObject(object))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Type.Argument: object expected");
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let message = new $root.org.jetbrains.kotlin.metadata.Type.Argument();
                            switch (object.projection) {
                            case "IN":
                            case 0:
                                message.projection = 0;
                                break;
                            case "OUT":
                            case 1:
                                message.projection = 1;
                                break;
                            case "INV":
                            case 2:
                                message.projection = 2;
                                break;
                            case "STAR":
                            case 3:
                                message.projection = 3;
                                break;
                            default:
                            }
                            if (object.type != null) {
                                if (!$util.isObject(object.type))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Type.Argument.type: object expected");
                                message.type = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.type, _depth + 1);
                            }
                            if (object.typeId != null)
                                message.typeId = object.typeId | 0;
                            return message;
                        };

                        /**
                         * Creates a plain object from an Argument message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @static
                         * @param {org.jetbrains.kotlin.metadata.Type.Argument} message Argument
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        Argument.toObject = function (message, options, _depth) {
                            if (!options)
                                options = {};
                            if (_depth === $undefined)
                                _depth = 0;
                            if (_depth > $util.recursionLimit)
                                throw $Error("max depth exceeded");
                            let object = {};
                            if (options.defaults) {
                                object.projection = options.enums === $String ? "INV" : 2;
                                object.type = null;
                                object.typeId = 0;
                            }
                            if (message.projection != null && $Object.hasOwnProperty.call(message, "projection"))
                                object.projection = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Type.Argument.Projection[message.projection] === $undefined ? message.projection : $root.org.jetbrains.kotlin.metadata.Type.Argument.Projection[message.projection] : message.projection;
                            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                                object.type = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.type, options, _depth + 1);
                            if (message.typeId != null && $Object.hasOwnProperty.call(message, "typeId"))
                                object.typeId = message.typeId;
                            return object;
                        };

                        /**
                         * Converts this Argument to JSON.
                         * @function toJSON
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        Argument.prototype.toJSON = function() {
                            return Argument.toObject(this, $protobuf.util.toJSONOptions);
                        };

                        /**
                         * Gets the type url for Argument
                         * @function getTypeUrl
                         * @memberof org.jetbrains.kotlin.metadata.Type.Argument
                         * @static
                         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns {string} The type url
                         */
                        Argument.getTypeUrl = function(prefix) {
                            if (prefix === $undefined)
                                prefix = "type.googleapis.com";
                            return prefix + "/org.jetbrains.kotlin.metadata.Type.Argument";
                        };

                        /**
                         * Projection enum.
                         * @name org.jetbrains.kotlin.metadata.Type.Argument.Projection
                         * @enum {number}
                         * @property {number} IN=0 IN value
                         * @property {number} OUT=1 OUT value
                         * @property {number} INV=2 INV value
                         * @property {number} STAR=3 STAR value
                         */
                        Argument.Projection = (function() {
                            const valuesById = $Object.create(null), values = $Object.create(valuesById);
                            values[valuesById[0] = "IN"] = 0;
                            values[valuesById[1] = "OUT"] = 1;
                            values[valuesById[2] = "INV"] = 2;
                            values[valuesById[3] = "STAR"] = 3;
                            return values;
                        })();

                        return Argument;
                    })();

                    return Type;
                })();

                metadata.TypeParameter = (function() {

                    /**
                     * Properties of a TypeParameter.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.TypeParameter.$Properties
                     * @property {number} id TypeParameter id
                     * @property {number} name TypeParameter name
                     * @property {boolean|null} [reified] TypeParameter reified
                     * @property {org.jetbrains.kotlin.metadata.TypeParameter.Variance|null} [variance] TypeParameter variance
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [upperBound] TypeParameter upperBound
                     * @property {Array.<number>|null} [upperBoundId] TypeParameter upperBoundId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] TypeParameter annotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a TypeParameter.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface ITypeParameter
                     * @augments org.jetbrains.kotlin.metadata.TypeParameter.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.TypeParameter.$Properties instead.
                     */

                    /**
                     * Shape of a TypeParameter.
                     * @typedef {org.jetbrains.kotlin.metadata.TypeParameter.$Properties} org.jetbrains.kotlin.metadata.TypeParameter.$Shape
                     */

                    /**
                     * Constructs a new TypeParameter.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a TypeParameter.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.TypeParameter.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const TypeParameter = function (properties) {
                        this.upperBound = [];
                        this.upperBoundId = [];
                        this.annotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * TypeParameter id.
                     * @member {number} id
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.id = 0;

                    /**
                     * TypeParameter name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.name = 0;

                    /**
                     * TypeParameter reified.
                     * @member {boolean} reified
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.reified = false;

                    /**
                     * TypeParameter variance.
                     * @member {org.jetbrains.kotlin.metadata.TypeParameter.Variance} variance
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.variance = 2;

                    /**
                     * TypeParameter upperBound.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} upperBound
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.upperBound = $util.emptyArray;

                    /**
                     * TypeParameter upperBoundId.
                     * @member {Array.<number>} upperBoundId
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.upperBoundId = $util.emptyArray;

                    /**
                     * TypeParameter annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     */
                    TypeParameter.prototype.annotation = $util.emptyArray;

                    /**
                     * Decodes a TypeParameter message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape} TypeParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeParameter.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message, value;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.TypeParameter();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.id = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    message.reified = reader.bool();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.TypeParameter.Variance[value] !== $undefined)
                                        message.variance = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.upperBound && message.upperBound.length))
                                        message.upperBound = [];
                                    message.upperBound.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 6: {
                                    if (wireType === 2) {
                                        if (!(message.upperBoundId && message.upperBoundId.length))
                                            message.upperBoundId = [];
                                        reader.int32s(message.upperBoundId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.upperBoundId && message.upperBoundId.length))
                                        message.upperBoundId = [];
                                    message.upperBoundId.push(reader.int32());
                                    continue;
                                }
                            case 100: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "id"))
                            throw $util.ProtocolError("missing required 'id'", { instance: message });
                        if (!$Object.hasOwnProperty.call(message, "name"))
                            throw $util.ProtocolError("missing required 'name'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a TypeParameter message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape} TypeParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeParameter.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a TypeParameter message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.TypeParameter} TypeParameter
                     */
                    TypeParameter.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.TypeParameter)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.TypeParameter();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.reified != null)
                            message.reified = $Boolean(object.reified);
                        switch (object.variance) {
                        case "IN":
                        case 0:
                            message.variance = 0;
                            break;
                        case "OUT":
                        case 1:
                            message.variance = 1;
                            break;
                        case "INV":
                        case 2:
                            message.variance = 2;
                            break;
                        default:
                        }
                        if (object.upperBound) {
                            if (!$Array.isArray(object.upperBound))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter.upperBound: array expected");
                            message.upperBound = $Array(object.upperBound.length);
                            for (let i = 0; i < object.upperBound.length; ++i) {
                                if (!$util.isObject(object.upperBound[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter.upperBound: object expected");
                                message.upperBound[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.upperBound[i], _depth + 1);
                            }
                        }
                        if (object.upperBoundId) {
                            if (!$Array.isArray(object.upperBoundId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter.upperBoundId: array expected");
                            message.upperBoundId = $Array(object.upperBoundId.length);
                            for (let i = 0; i < object.upperBoundId.length; ++i)
                                message.upperBoundId[i] = object.upperBoundId[i] | 0;
                        }
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeParameter.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a TypeParameter message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.TypeParameter} message TypeParameter
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    TypeParameter.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.upperBound = [];
                            object.upperBoundId = [];
                            object.annotation = [];
                        }
                        if (options.defaults) {
                            object.id = 0;
                            object.name = 0;
                            object.reified = false;
                            object.variance = options.enums === $String ? "INV" : 2;
                        }
                        if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                            object.id = message.id;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.reified != null && $Object.hasOwnProperty.call(message, "reified"))
                            object.reified = message.reified;
                        if (message.variance != null && $Object.hasOwnProperty.call(message, "variance"))
                            object.variance = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.TypeParameter.Variance[message.variance] === $undefined ? message.variance : $root.org.jetbrains.kotlin.metadata.TypeParameter.Variance[message.variance] : message.variance;
                        if (message.upperBound && message.upperBound.length) {
                            object.upperBound = $Array(message.upperBound.length);
                            for (let j = 0; j < message.upperBound.length; ++j)
                                object.upperBound[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.upperBound[j], options, _depth + 1);
                        }
                        if (message.upperBoundId && message.upperBoundId.length) {
                            object.upperBoundId = $Array(message.upperBoundId.length);
                            for (let j = 0; j < message.upperBoundId.length; ++j)
                                object.upperBoundId[j] = message.upperBoundId[j];
                        }
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this TypeParameter to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    TypeParameter.prototype.toJSON = function() {
                        return TypeParameter.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for TypeParameter
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.TypeParameter
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    TypeParameter.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.TypeParameter";
                    };

                    /**
                     * Variance enum.
                     * @name org.jetbrains.kotlin.metadata.TypeParameter.Variance
                     * @enum {number}
                     * @property {number} IN=0 IN value
                     * @property {number} OUT=1 OUT value
                     * @property {number} INV=2 INV value
                     */
                    TypeParameter.Variance = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "IN"] = 0;
                        values[valuesById[1] = "OUT"] = 1;
                        values[valuesById[2] = "INV"] = 2;
                        return values;
                    })();

                    return TypeParameter;
                })();

                metadata.Class = (function() {

                    /**
                     * Properties of a Class.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Class.$Properties
                     * @property {number|null} [flags] Class flags
                     * @property {number} fqName Class fqName
                     * @property {number|null} [companionObjectName] Class companionObjectName
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>|null} [typeParameter] Class typeParameter
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [supertype] Class supertype
                     * @property {Array.<number>|null} [supertypeId] Class supertypeId
                     * @property {Array.<number>|null} [nestedClassName] Class nestedClassName
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [contextReceiverType] Class contextReceiverType
                     * @property {Array.<number>|null} [contextReceiverTypeId] Class contextReceiverTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Constructor.$Properties>|null} [_constructor] Class _constructor
                     * @property {Array.<org.jetbrains.kotlin.metadata.Function.$Properties>|null} ["function"] Class function
                     * @property {Array.<org.jetbrains.kotlin.metadata.Property.$Properties>|null} [property] Class property
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeAlias.$Properties>|null} [typeAlias] Class typeAlias
                     * @property {Array.<org.jetbrains.kotlin.metadata.EnumEntry.$Properties>|null} [enumEntry] Class enumEntry
                     * @property {Array.<number>|null} [sealedSubclassFqName] Class sealedSubclassFqName
                     * @property {number|null} [inlineClassUnderlyingPropertyName] Class inlineClassUnderlyingPropertyName
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [inlineClassUnderlyingType] Class inlineClassUnderlyingType
                     * @property {number|null} [inlineClassUnderlyingTypeId] Class inlineClassUnderlyingTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Class annotation
                     * @property {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null} [typeTable] Class typeTable
                     * @property {Array.<number>|null} [versionRequirement] Class versionRequirement
                     * @property {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null} [versionRequirementTable] Class versionRequirementTable
                     * @property {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>|null} [compilerPluginData] Class compilerPluginData
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Class.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IClass
                     * @augments org.jetbrains.kotlin.metadata.Class.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Class.$Properties instead.
                     */

                    /**
                     * Shape of a Class.
                     * @typedef {org.jetbrains.kotlin.metadata.Class.$Properties} org.jetbrains.kotlin.metadata.Class.$Shape
                     */

                    /**
                     * Constructs a new Class.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Class.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Class.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Class = function (properties) {
                        this.typeParameter = [];
                        this.supertype = [];
                        this.supertypeId = [];
                        this.nestedClassName = [];
                        this.contextReceiverType = [];
                        this.contextReceiverTypeId = [];
                        this._constructor = [];
                        this["function"] = [];
                        this.property = [];
                        this.typeAlias = [];
                        this.enumEntry = [];
                        this.sealedSubclassFqName = [];
                        this.annotation = [];
                        this.versionRequirement = [];
                        this.compilerPluginData = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Class flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.flags = 6;

                    /**
                     * Class fqName.
                     * @member {number} fqName
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.fqName = 0;

                    /**
                     * Class companionObjectName.
                     * @member {number} companionObjectName
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.companionObjectName = 0;

                    /**
                     * Class typeParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>} typeParameter
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.typeParameter = $util.emptyArray;

                    /**
                     * Class supertype.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} supertype
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.supertype = $util.emptyArray;

                    /**
                     * Class supertypeId.
                     * @member {Array.<number>} supertypeId
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.supertypeId = $util.emptyArray;

                    /**
                     * Class nestedClassName.
                     * @member {Array.<number>} nestedClassName
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.nestedClassName = $util.emptyArray;

                    /**
                     * Class contextReceiverType.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} contextReceiverType
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.contextReceiverType = $util.emptyArray;

                    /**
                     * Class contextReceiverTypeId.
                     * @member {Array.<number>} contextReceiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.contextReceiverTypeId = $util.emptyArray;

                    /**
                     * Class _constructor.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Constructor.$Properties>} _constructor
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype._constructor = $util.emptyArray;

                    /**
                     * Class function.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Function.$Properties>} function
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype["function"] = $util.emptyArray;

                    /**
                     * Class property.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Property.$Properties>} property
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.property = $util.emptyArray;

                    /**
                     * Class typeAlias.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeAlias.$Properties>} typeAlias
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.typeAlias = $util.emptyArray;

                    /**
                     * Class enumEntry.
                     * @member {Array.<org.jetbrains.kotlin.metadata.EnumEntry.$Properties>} enumEntry
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.enumEntry = $util.emptyArray;

                    /**
                     * Class sealedSubclassFqName.
                     * @member {Array.<number>} sealedSubclassFqName
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.sealedSubclassFqName = $util.emptyArray;

                    /**
                     * Class inlineClassUnderlyingPropertyName.
                     * @member {number} inlineClassUnderlyingPropertyName
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.inlineClassUnderlyingPropertyName = 0;

                    /**
                     * Class inlineClassUnderlyingType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} inlineClassUnderlyingType
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.inlineClassUnderlyingType = null;

                    /**
                     * Class inlineClassUnderlyingTypeId.
                     * @member {number} inlineClassUnderlyingTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.inlineClassUnderlyingTypeId = 0;

                    /**
                     * Class annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.annotation = $util.emptyArray;

                    /**
                     * Class typeTable.
                     * @member {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null|undefined} typeTable
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.typeTable = null;

                    /**
                     * Class versionRequirement.
                     * @member {Array.<number>} versionRequirement
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.versionRequirement = $util.emptyArray;

                    /**
                     * Class versionRequirementTable.
                     * @member {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null|undefined} versionRequirementTable
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.versionRequirementTable = null;

                    /**
                     * Class compilerPluginData.
                     * @member {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>} compilerPluginData
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     */
                    Class.prototype.compilerPluginData = $util.emptyArray;

                    /**
                     * Decodes a Class message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape} Class
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Class.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Class();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    message.fqName = reader.int32();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    message.companionObjectName = reader.int32();
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeParameter && message.typeParameter.length))
                                        message.typeParameter = [];
                                    message.typeParameter.push($root.org.jetbrains.kotlin.metadata.TypeParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.supertype && message.supertype.length))
                                        message.supertype = [];
                                    message.supertype.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 2: {
                                    if (wireType === 2) {
                                        if (!(message.supertypeId && message.supertypeId.length))
                                            message.supertypeId = [];
                                        reader.int32s(message.supertypeId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.supertypeId && message.supertypeId.length))
                                        message.supertypeId = [];
                                    message.supertypeId.push(reader.int32());
                                    continue;
                                }
                            case 7: {
                                    if (wireType === 2) {
                                        if (!(message.nestedClassName && message.nestedClassName.length))
                                            message.nestedClassName = [];
                                        reader.int32s(message.nestedClassName);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.nestedClassName && message.nestedClassName.length))
                                        message.nestedClassName = [];
                                    message.nestedClassName.push(reader.int32());
                                    continue;
                                }
                            case 20: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.contextReceiverType && message.contextReceiverType.length))
                                        message.contextReceiverType = [];
                                    message.contextReceiverType.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 21: {
                                    if (wireType === 2) {
                                        if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                            message.contextReceiverTypeId = [];
                                        reader.int32s(message.contextReceiverTypeId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                        message.contextReceiverTypeId = [];
                                    message.contextReceiverTypeId.push(reader.int32());
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message._constructor && message._constructor.length))
                                        message._constructor = [];
                                    message._constructor.push($root.org.jetbrains.kotlin.metadata.Constructor.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 9: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message["function"] && message["function"].length))
                                        message["function"] = [];
                                    message["function"].push($root.org.jetbrains.kotlin.metadata.Function.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 10: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.property && message.property.length))
                                        message.property = [];
                                    message.property.push($root.org.jetbrains.kotlin.metadata.Property.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 11: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeAlias && message.typeAlias.length))
                                        message.typeAlias = [];
                                    message.typeAlias.push($root.org.jetbrains.kotlin.metadata.TypeAlias.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 13: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.enumEntry && message.enumEntry.length))
                                        message.enumEntry = [];
                                    message.enumEntry.push($root.org.jetbrains.kotlin.metadata.EnumEntry.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 16: {
                                    if (wireType === 2) {
                                        if (!(message.sealedSubclassFqName && message.sealedSubclassFqName.length))
                                            message.sealedSubclassFqName = [];
                                        reader.int32s(message.sealedSubclassFqName);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.sealedSubclassFqName && message.sealedSubclassFqName.length))
                                        message.sealedSubclassFqName = [];
                                    message.sealedSubclassFqName.push(reader.int32());
                                    continue;
                                }
                            case 17: {
                                    if (wireType !== 0)
                                        break;
                                    message.inlineClassUnderlyingPropertyName = reader.int32();
                                    continue;
                                }
                            case 18: {
                                    if (wireType !== 2)
                                        break;
                                    message.inlineClassUnderlyingType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.inlineClassUnderlyingType);
                                    continue;
                                }
                            case 19: {
                                    if (wireType !== 0)
                                        break;
                                    message.inlineClassUnderlyingTypeId = reader.int32();
                                    continue;
                                }
                            case 25: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 30: {
                                    if (wireType !== 2)
                                        break;
                                    message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.decode(reader, reader.size(), $undefined, _depth + 1, message.typeTable);
                                    continue;
                                }
                            case 31: {
                                    if (wireType === 2) {
                                        if (!(message.versionRequirement && message.versionRequirement.length))
                                            message.versionRequirement = [];
                                        reader.int32s(message.versionRequirement);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.versionRequirement && message.versionRequirement.length))
                                        message.versionRequirement = [];
                                    message.versionRequirement.push(reader.int32());
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    message.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.decode(reader, reader.size(), $undefined, _depth + 1, message.versionRequirementTable);
                                    continue;
                                }
                            case 33: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.compilerPluginData && message.compilerPluginData.length))
                                        message.compilerPluginData = [];
                                    message.compilerPluginData.push($root.org.jetbrains.kotlin.metadata.CompilerPluginData.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "fqName"))
                            throw $util.ProtocolError("missing required 'fqName'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a Class message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape} Class
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Class.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Class message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Class} Class
                     */
                    Class.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Class)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Class: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Class();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.fqName != null)
                            message.fqName = object.fqName | 0;
                        if (object.companionObjectName != null)
                            message.companionObjectName = object.companionObjectName | 0;
                        if (object.typeParameter) {
                            if (!$Array.isArray(object.typeParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.typeParameter: array expected");
                            message.typeParameter = $Array(object.typeParameter.length);
                            for (let i = 0; i < object.typeParameter.length; ++i) {
                                if (!$util.isObject(object.typeParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.typeParameter: object expected");
                                message.typeParameter[i] = $root.org.jetbrains.kotlin.metadata.TypeParameter.fromObject(object.typeParameter[i], _depth + 1);
                            }
                        }
                        if (object.supertype) {
                            if (!$Array.isArray(object.supertype))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.supertype: array expected");
                            message.supertype = $Array(object.supertype.length);
                            for (let i = 0; i < object.supertype.length; ++i) {
                                if (!$util.isObject(object.supertype[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.supertype: object expected");
                                message.supertype[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.supertype[i], _depth + 1);
                            }
                        }
                        if (object.supertypeId) {
                            if (!$Array.isArray(object.supertypeId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.supertypeId: array expected");
                            message.supertypeId = $Array(object.supertypeId.length);
                            for (let i = 0; i < object.supertypeId.length; ++i)
                                message.supertypeId[i] = object.supertypeId[i] | 0;
                        }
                        if (object.nestedClassName) {
                            if (!$Array.isArray(object.nestedClassName))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.nestedClassName: array expected");
                            message.nestedClassName = $Array(object.nestedClassName.length);
                            for (let i = 0; i < object.nestedClassName.length; ++i)
                                message.nestedClassName[i] = object.nestedClassName[i] | 0;
                        }
                        if (object.contextReceiverType) {
                            if (!$Array.isArray(object.contextReceiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.contextReceiverType: array expected");
                            message.contextReceiverType = $Array(object.contextReceiverType.length);
                            for (let i = 0; i < object.contextReceiverType.length; ++i) {
                                if (!$util.isObject(object.contextReceiverType[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.contextReceiverType: object expected");
                                message.contextReceiverType[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.contextReceiverType[i], _depth + 1);
                            }
                        }
                        if (object.contextReceiverTypeId) {
                            if (!$Array.isArray(object.contextReceiverTypeId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.contextReceiverTypeId: array expected");
                            message.contextReceiverTypeId = $Array(object.contextReceiverTypeId.length);
                            for (let i = 0; i < object.contextReceiverTypeId.length; ++i)
                                message.contextReceiverTypeId[i] = object.contextReceiverTypeId[i] | 0;
                        }
                        if (object._constructor) {
                            if (!$Array.isArray(object._constructor))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class._constructor: array expected");
                            message._constructor = $Array(object._constructor.length);
                            for (let i = 0; i < object._constructor.length; ++i) {
                                if (!$util.isObject(object._constructor[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class._constructor: object expected");
                                message._constructor[i] = $root.org.jetbrains.kotlin.metadata.Constructor.fromObject(object._constructor[i], _depth + 1);
                            }
                        }
                        if (object["function"]) {
                            if (!$Array.isArray(object["function"]))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.function: array expected");
                            message["function"] = $Array(object["function"].length);
                            for (let i = 0; i < object["function"].length; ++i) {
                                if (!$util.isObject(object["function"][i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.function: object expected");
                                message["function"][i] = $root.org.jetbrains.kotlin.metadata.Function.fromObject(object["function"][i], _depth + 1);
                            }
                        }
                        if (object.property) {
                            if (!$Array.isArray(object.property))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.property: array expected");
                            message.property = $Array(object.property.length);
                            for (let i = 0; i < object.property.length; ++i) {
                                if (!$util.isObject(object.property[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.property: object expected");
                                message.property[i] = $root.org.jetbrains.kotlin.metadata.Property.fromObject(object.property[i], _depth + 1);
                            }
                        }
                        if (object.typeAlias) {
                            if (!$Array.isArray(object.typeAlias))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.typeAlias: array expected");
                            message.typeAlias = $Array(object.typeAlias.length);
                            for (let i = 0; i < object.typeAlias.length; ++i) {
                                if (!$util.isObject(object.typeAlias[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.typeAlias: object expected");
                                message.typeAlias[i] = $root.org.jetbrains.kotlin.metadata.TypeAlias.fromObject(object.typeAlias[i], _depth + 1);
                            }
                        }
                        if (object.enumEntry) {
                            if (!$Array.isArray(object.enumEntry))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.enumEntry: array expected");
                            message.enumEntry = $Array(object.enumEntry.length);
                            for (let i = 0; i < object.enumEntry.length; ++i) {
                                if (!$util.isObject(object.enumEntry[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.enumEntry: object expected");
                                message.enumEntry[i] = $root.org.jetbrains.kotlin.metadata.EnumEntry.fromObject(object.enumEntry[i], _depth + 1);
                            }
                        }
                        if (object.sealedSubclassFqName) {
                            if (!$Array.isArray(object.sealedSubclassFqName))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.sealedSubclassFqName: array expected");
                            message.sealedSubclassFqName = $Array(object.sealedSubclassFqName.length);
                            for (let i = 0; i < object.sealedSubclassFqName.length; ++i)
                                message.sealedSubclassFqName[i] = object.sealedSubclassFqName[i] | 0;
                        }
                        if (object.inlineClassUnderlyingPropertyName != null)
                            message.inlineClassUnderlyingPropertyName = object.inlineClassUnderlyingPropertyName | 0;
                        if (object.inlineClassUnderlyingType != null) {
                            if (!$util.isObject(object.inlineClassUnderlyingType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.inlineClassUnderlyingType: object expected");
                            message.inlineClassUnderlyingType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.inlineClassUnderlyingType, _depth + 1);
                        }
                        if (object.inlineClassUnderlyingTypeId != null)
                            message.inlineClassUnderlyingTypeId = object.inlineClassUnderlyingTypeId | 0;
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        if (object.typeTable != null) {
                            if (!$util.isObject(object.typeTable))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.typeTable: object expected");
                            message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.fromObject(object.typeTable, _depth + 1);
                        }
                        if (object.versionRequirement) {
                            if (!$Array.isArray(object.versionRequirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.versionRequirement: array expected");
                            message.versionRequirement = $Array(object.versionRequirement.length);
                            for (let i = 0; i < object.versionRequirement.length; ++i)
                                message.versionRequirement[i] = object.versionRequirement[i] | 0;
                        }
                        if (object.versionRequirementTable != null) {
                            if (!$util.isObject(object.versionRequirementTable))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.versionRequirementTable: object expected");
                            message.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.fromObject(object.versionRequirementTable, _depth + 1);
                        }
                        if (object.compilerPluginData) {
                            if (!$Array.isArray(object.compilerPluginData))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Class.compilerPluginData: array expected");
                            message.compilerPluginData = $Array(object.compilerPluginData.length);
                            for (let i = 0; i < object.compilerPluginData.length; ++i) {
                                if (!$util.isObject(object.compilerPluginData[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Class.compilerPluginData: object expected");
                                message.compilerPluginData[i] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.fromObject(object.compilerPluginData[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Class message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Class} message Class
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Class.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.supertypeId = [];
                            object.typeParameter = [];
                            object.supertype = [];
                            object.nestedClassName = [];
                            object._constructor = [];
                            object["function"] = [];
                            object.property = [];
                            object.typeAlias = [];
                            object.enumEntry = [];
                            object.sealedSubclassFqName = [];
                            object.contextReceiverType = [];
                            object.contextReceiverTypeId = [];
                            object.annotation = [];
                            object.versionRequirement = [];
                            object.compilerPluginData = [];
                        }
                        if (options.defaults) {
                            object.flags = 6;
                            object.fqName = 0;
                            object.companionObjectName = 0;
                            object.inlineClassUnderlyingPropertyName = 0;
                            object.inlineClassUnderlyingType = null;
                            object.inlineClassUnderlyingTypeId = 0;
                            object.typeTable = null;
                            object.versionRequirementTable = null;
                        }
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.supertypeId && message.supertypeId.length) {
                            object.supertypeId = $Array(message.supertypeId.length);
                            for (let j = 0; j < message.supertypeId.length; ++j)
                                object.supertypeId[j] = message.supertypeId[j];
                        }
                        if (message.fqName != null && $Object.hasOwnProperty.call(message, "fqName"))
                            object.fqName = message.fqName;
                        if (message.companionObjectName != null && $Object.hasOwnProperty.call(message, "companionObjectName"))
                            object.companionObjectName = message.companionObjectName;
                        if (message.typeParameter && message.typeParameter.length) {
                            object.typeParameter = $Array(message.typeParameter.length);
                            for (let j = 0; j < message.typeParameter.length; ++j)
                                object.typeParameter[j] = $root.org.jetbrains.kotlin.metadata.TypeParameter.toObject(message.typeParameter[j], options, _depth + 1);
                        }
                        if (message.supertype && message.supertype.length) {
                            object.supertype = $Array(message.supertype.length);
                            for (let j = 0; j < message.supertype.length; ++j)
                                object.supertype[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.supertype[j], options, _depth + 1);
                        }
                        if (message.nestedClassName && message.nestedClassName.length) {
                            object.nestedClassName = $Array(message.nestedClassName.length);
                            for (let j = 0; j < message.nestedClassName.length; ++j)
                                object.nestedClassName[j] = message.nestedClassName[j];
                        }
                        if (message._constructor && message._constructor.length) {
                            object._constructor = $Array(message._constructor.length);
                            for (let j = 0; j < message._constructor.length; ++j)
                                object._constructor[j] = $root.org.jetbrains.kotlin.metadata.Constructor.toObject(message._constructor[j], options, _depth + 1);
                        }
                        if (message["function"] && message["function"].length) {
                            object["function"] = $Array(message["function"].length);
                            for (let j = 0; j < message["function"].length; ++j)
                                object["function"][j] = $root.org.jetbrains.kotlin.metadata.Function.toObject(message["function"][j], options, _depth + 1);
                        }
                        if (message.property && message.property.length) {
                            object.property = $Array(message.property.length);
                            for (let j = 0; j < message.property.length; ++j)
                                object.property[j] = $root.org.jetbrains.kotlin.metadata.Property.toObject(message.property[j], options, _depth + 1);
                        }
                        if (message.typeAlias && message.typeAlias.length) {
                            object.typeAlias = $Array(message.typeAlias.length);
                            for (let j = 0; j < message.typeAlias.length; ++j)
                                object.typeAlias[j] = $root.org.jetbrains.kotlin.metadata.TypeAlias.toObject(message.typeAlias[j], options, _depth + 1);
                        }
                        if (message.enumEntry && message.enumEntry.length) {
                            object.enumEntry = $Array(message.enumEntry.length);
                            for (let j = 0; j < message.enumEntry.length; ++j)
                                object.enumEntry[j] = $root.org.jetbrains.kotlin.metadata.EnumEntry.toObject(message.enumEntry[j], options, _depth + 1);
                        }
                        if (message.sealedSubclassFqName && message.sealedSubclassFqName.length) {
                            object.sealedSubclassFqName = $Array(message.sealedSubclassFqName.length);
                            for (let j = 0; j < message.sealedSubclassFqName.length; ++j)
                                object.sealedSubclassFqName[j] = message.sealedSubclassFqName[j];
                        }
                        if (message.inlineClassUnderlyingPropertyName != null && $Object.hasOwnProperty.call(message, "inlineClassUnderlyingPropertyName"))
                            object.inlineClassUnderlyingPropertyName = message.inlineClassUnderlyingPropertyName;
                        if (message.inlineClassUnderlyingType != null && $Object.hasOwnProperty.call(message, "inlineClassUnderlyingType"))
                            object.inlineClassUnderlyingType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.inlineClassUnderlyingType, options, _depth + 1);
                        if (message.inlineClassUnderlyingTypeId != null && $Object.hasOwnProperty.call(message, "inlineClassUnderlyingTypeId"))
                            object.inlineClassUnderlyingTypeId = message.inlineClassUnderlyingTypeId;
                        if (message.contextReceiverType && message.contextReceiverType.length) {
                            object.contextReceiverType = $Array(message.contextReceiverType.length);
                            for (let j = 0; j < message.contextReceiverType.length; ++j)
                                object.contextReceiverType[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.contextReceiverType[j], options, _depth + 1);
                        }
                        if (message.contextReceiverTypeId && message.contextReceiverTypeId.length) {
                            object.contextReceiverTypeId = $Array(message.contextReceiverTypeId.length);
                            for (let j = 0; j < message.contextReceiverTypeId.length; ++j)
                                object.contextReceiverTypeId[j] = message.contextReceiverTypeId[j];
                        }
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.typeTable != null && $Object.hasOwnProperty.call(message, "typeTable"))
                            object.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.toObject(message.typeTable, options, _depth + 1);
                        if (message.versionRequirement && message.versionRequirement.length) {
                            object.versionRequirement = $Array(message.versionRequirement.length);
                            for (let j = 0; j < message.versionRequirement.length; ++j)
                                object.versionRequirement[j] = message.versionRequirement[j];
                        }
                        if (message.versionRequirementTable != null && $Object.hasOwnProperty.call(message, "versionRequirementTable"))
                            object.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.toObject(message.versionRequirementTable, options, _depth + 1);
                        if (message.compilerPluginData && message.compilerPluginData.length) {
                            object.compilerPluginData = $Array(message.compilerPluginData.length);
                            for (let j = 0; j < message.compilerPluginData.length; ++j)
                                object.compilerPluginData[j] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.toObject(message.compilerPluginData[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Class to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Class.prototype.toJSON = function() {
                        return Class.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Class
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Class
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Class.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Class";
                    };

                    /**
                     * Kind enum.
                     * @name org.jetbrains.kotlin.metadata.Class.Kind
                     * @enum {number}
                     * @property {number} CLASS=0 CLASS value
                     * @property {number} INTERFACE=1 INTERFACE value
                     * @property {number} ENUM_CLASS=2 ENUM_CLASS value
                     * @property {number} ENUM_ENTRY=3 ENUM_ENTRY value
                     * @property {number} ANNOTATION_CLASS=4 ANNOTATION_CLASS value
                     * @property {number} OBJECT=5 OBJECT value
                     * @property {number} COMPANION_OBJECT=6 COMPANION_OBJECT value
                     */
                    Class.Kind = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "CLASS"] = 0;
                        values[valuesById[1] = "INTERFACE"] = 1;
                        values[valuesById[2] = "ENUM_CLASS"] = 2;
                        values[valuesById[3] = "ENUM_ENTRY"] = 3;
                        values[valuesById[4] = "ANNOTATION_CLASS"] = 4;
                        values[valuesById[5] = "OBJECT"] = 5;
                        values[valuesById[6] = "COMPANION_OBJECT"] = 6;
                        return values;
                    })();

                    return Class;
                })();

                metadata.Package = (function() {

                    /**
                     * Properties of a Package.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Package.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.Function.$Properties>|null} ["function"] Package function
                     * @property {Array.<org.jetbrains.kotlin.metadata.Property.$Properties>|null} [property] Package property
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeAlias.$Properties>|null} [typeAlias] Package typeAlias
                     * @property {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null} [typeTable] Package typeTable
                     * @property {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null} [versionRequirementTable] Package versionRequirementTable
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Package.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IPackage
                     * @augments org.jetbrains.kotlin.metadata.Package.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Package.$Properties instead.
                     */

                    /**
                     * Shape of a Package.
                     * @typedef {org.jetbrains.kotlin.metadata.Package.$Properties} org.jetbrains.kotlin.metadata.Package.$Shape
                     */

                    /**
                     * Constructs a new Package.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Package.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Package.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Package = function (properties) {
                        this["function"] = [];
                        this.property = [];
                        this.typeAlias = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Package function.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Function.$Properties>} function
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     */
                    Package.prototype["function"] = $util.emptyArray;

                    /**
                     * Package property.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Property.$Properties>} property
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     */
                    Package.prototype.property = $util.emptyArray;

                    /**
                     * Package typeAlias.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeAlias.$Properties>} typeAlias
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     */
                    Package.prototype.typeAlias = $util.emptyArray;

                    /**
                     * Package typeTable.
                     * @member {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null|undefined} typeTable
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     */
                    Package.prototype.typeTable = null;

                    /**
                     * Package versionRequirementTable.
                     * @member {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null|undefined} versionRequirementTable
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     */
                    Package.prototype.versionRequirementTable = null;

                    /**
                     * Decodes a Package message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape} Package
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Package.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Package();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message["function"] && message["function"].length))
                                        message["function"] = [];
                                    message["function"].push($root.org.jetbrains.kotlin.metadata.Function.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.property && message.property.length))
                                        message.property = [];
                                    message.property.push($root.org.jetbrains.kotlin.metadata.Property.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeAlias && message.typeAlias.length))
                                        message.typeAlias = [];
                                    message.typeAlias.push($root.org.jetbrains.kotlin.metadata.TypeAlias.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 30: {
                                    if (wireType !== 2)
                                        break;
                                    message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.decode(reader, reader.size(), $undefined, _depth + 1, message.typeTable);
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    message.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.decode(reader, reader.size(), $undefined, _depth + 1, message.versionRequirementTable);
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a Package message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape} Package
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Package.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Package message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Package} Package
                     */
                    Package.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Package)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Package: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Package();
                        if (object["function"]) {
                            if (!$Array.isArray(object["function"]))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Package.function: array expected");
                            message["function"] = $Array(object["function"].length);
                            for (let i = 0; i < object["function"].length; ++i) {
                                if (!$util.isObject(object["function"][i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Package.function: object expected");
                                message["function"][i] = $root.org.jetbrains.kotlin.metadata.Function.fromObject(object["function"][i], _depth + 1);
                            }
                        }
                        if (object.property) {
                            if (!$Array.isArray(object.property))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Package.property: array expected");
                            message.property = $Array(object.property.length);
                            for (let i = 0; i < object.property.length; ++i) {
                                if (!$util.isObject(object.property[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Package.property: object expected");
                                message.property[i] = $root.org.jetbrains.kotlin.metadata.Property.fromObject(object.property[i], _depth + 1);
                            }
                        }
                        if (object.typeAlias) {
                            if (!$Array.isArray(object.typeAlias))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Package.typeAlias: array expected");
                            message.typeAlias = $Array(object.typeAlias.length);
                            for (let i = 0; i < object.typeAlias.length; ++i) {
                                if (!$util.isObject(object.typeAlias[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Package.typeAlias: object expected");
                                message.typeAlias[i] = $root.org.jetbrains.kotlin.metadata.TypeAlias.fromObject(object.typeAlias[i], _depth + 1);
                            }
                        }
                        if (object.typeTable != null) {
                            if (!$util.isObject(object.typeTable))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Package.typeTable: object expected");
                            message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.fromObject(object.typeTable, _depth + 1);
                        }
                        if (object.versionRequirementTable != null) {
                            if (!$util.isObject(object.versionRequirementTable))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Package.versionRequirementTable: object expected");
                            message.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.fromObject(object.versionRequirementTable, _depth + 1);
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Package message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Package} message Package
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Package.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object["function"] = [];
                            object.property = [];
                            object.typeAlias = [];
                        }
                        if (options.defaults) {
                            object.typeTable = null;
                            object.versionRequirementTable = null;
                        }
                        if (message["function"] && message["function"].length) {
                            object["function"] = $Array(message["function"].length);
                            for (let j = 0; j < message["function"].length; ++j)
                                object["function"][j] = $root.org.jetbrains.kotlin.metadata.Function.toObject(message["function"][j], options, _depth + 1);
                        }
                        if (message.property && message.property.length) {
                            object.property = $Array(message.property.length);
                            for (let j = 0; j < message.property.length; ++j)
                                object.property[j] = $root.org.jetbrains.kotlin.metadata.Property.toObject(message.property[j], options, _depth + 1);
                        }
                        if (message.typeAlias && message.typeAlias.length) {
                            object.typeAlias = $Array(message.typeAlias.length);
                            for (let j = 0; j < message.typeAlias.length; ++j)
                                object.typeAlias[j] = $root.org.jetbrains.kotlin.metadata.TypeAlias.toObject(message.typeAlias[j], options, _depth + 1);
                        }
                        if (message.typeTable != null && $Object.hasOwnProperty.call(message, "typeTable"))
                            object.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.toObject(message.typeTable, options, _depth + 1);
                        if (message.versionRequirementTable != null && $Object.hasOwnProperty.call(message, "versionRequirementTable"))
                            object.versionRequirementTable = $root.org.jetbrains.kotlin.metadata.VersionRequirementTable.toObject(message.versionRequirementTable, options, _depth + 1);
                        return object;
                    };

                    /**
                     * Converts this Package to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Package.prototype.toJSON = function() {
                        return Package.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Package
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Package
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Package.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Package";
                    };

                    return Package;
                })();

                metadata.TypeTable = (function() {

                    /**
                     * Properties of a TypeTable.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.TypeTable.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [type] TypeTable type
                     * @property {number|null} [firstNullable] TypeTable firstNullable
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a TypeTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface ITypeTable
                     * @augments org.jetbrains.kotlin.metadata.TypeTable.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.TypeTable.$Properties instead.
                     */

                    /**
                     * Shape of a TypeTable.
                     * @typedef {org.jetbrains.kotlin.metadata.TypeTable.$Properties} org.jetbrains.kotlin.metadata.TypeTable.$Shape
                     */

                    /**
                     * Constructs a new TypeTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a TypeTable.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.TypeTable.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const TypeTable = function (properties) {
                        this.type = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * TypeTable type.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} type
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @instance
                     */
                    TypeTable.prototype.type = $util.emptyArray;

                    /**
                     * TypeTable firstNullable.
                     * @member {number} firstNullable
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @instance
                     */
                    TypeTable.prototype.firstNullable = -1;

                    /**
                     * Decodes a TypeTable message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape} TypeTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeTable.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.TypeTable();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.type && message.type.length))
                                        message.type = [];
                                    message.type.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.firstNullable = reader.int32();
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a TypeTable message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape} TypeTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeTable.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a TypeTable message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.TypeTable} TypeTable
                     */
                    TypeTable.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.TypeTable)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.TypeTable: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.TypeTable();
                        if (object.type) {
                            if (!$Array.isArray(object.type))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeTable.type: array expected");
                            message.type = $Array(object.type.length);
                            for (let i = 0; i < object.type.length; ++i) {
                                if (!$util.isObject(object.type[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeTable.type: object expected");
                                message.type[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.type[i], _depth + 1);
                            }
                        }
                        if (object.firstNullable != null)
                            message.firstNullable = object.firstNullable | 0;
                        return message;
                    };

                    /**
                     * Creates a plain object from a TypeTable message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.TypeTable} message TypeTable
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    TypeTable.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.type = [];
                        if (options.defaults)
                            object.firstNullable = -1;
                        if (message.type && message.type.length) {
                            object.type = $Array(message.type.length);
                            for (let j = 0; j < message.type.length; ++j)
                                object.type[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.type[j], options, _depth + 1);
                        }
                        if (message.firstNullable != null && $Object.hasOwnProperty.call(message, "firstNullable"))
                            object.firstNullable = message.firstNullable;
                        return object;
                    };

                    /**
                     * Converts this TypeTable to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    TypeTable.prototype.toJSON = function() {
                        return TypeTable.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for TypeTable
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.TypeTable
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    TypeTable.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.TypeTable";
                    };

                    return TypeTable;
                })();

                metadata.Constructor = (function() {

                    /**
                     * Properties of a Constructor.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Constructor.$Properties
                     * @property {number|null} [flags] Constructor flags
                     * @property {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>|null} [valueParameter] Constructor valueParameter
                     * @property {Array.<number>|null} [versionRequirement] Constructor versionRequirement
                     * @property {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>|null} [compilerPluginData] Constructor compilerPluginData
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Constructor annotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Constructor.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IConstructor
                     * @augments org.jetbrains.kotlin.metadata.Constructor.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Constructor.$Properties instead.
                     */

                    /**
                     * Shape of a Constructor.
                     * @typedef {org.jetbrains.kotlin.metadata.Constructor.$Properties} org.jetbrains.kotlin.metadata.Constructor.$Shape
                     */

                    /**
                     * Constructs a new Constructor.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Constructor.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Constructor.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Constructor = function (properties) {
                        this.valueParameter = [];
                        this.versionRequirement = [];
                        this.compilerPluginData = [];
                        this.annotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Constructor flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     */
                    Constructor.prototype.flags = 6;

                    /**
                     * Constructor valueParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>} valueParameter
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     */
                    Constructor.prototype.valueParameter = $util.emptyArray;

                    /**
                     * Constructor versionRequirement.
                     * @member {Array.<number>} versionRequirement
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     */
                    Constructor.prototype.versionRequirement = $util.emptyArray;

                    /**
                     * Constructor compilerPluginData.
                     * @member {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>} compilerPluginData
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     */
                    Constructor.prototype.compilerPluginData = $util.emptyArray;

                    /**
                     * Constructor annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     */
                    Constructor.prototype.annotation = $util.emptyArray;

                    /**
                     * Decodes a Constructor message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape} Constructor
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Constructor.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Constructor();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.valueParameter && message.valueParameter.length))
                                        message.valueParameter = [];
                                    message.valueParameter.push($root.org.jetbrains.kotlin.metadata.ValueParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 31: {
                                    if (wireType === 2) {
                                        if (!(message.versionRequirement && message.versionRequirement.length))
                                            message.versionRequirement = [];
                                        reader.int32s(message.versionRequirement);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.versionRequirement && message.versionRequirement.length))
                                        message.versionRequirement = [];
                                    message.versionRequirement.push(reader.int32());
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.compilerPluginData && message.compilerPluginData.length))
                                        message.compilerPluginData = [];
                                    message.compilerPluginData.push($root.org.jetbrains.kotlin.metadata.CompilerPluginData.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a Constructor message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape} Constructor
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Constructor.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Constructor message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Constructor} Constructor
                     */
                    Constructor.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Constructor)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Constructor();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.valueParameter) {
                            if (!$Array.isArray(object.valueParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.valueParameter: array expected");
                            message.valueParameter = $Array(object.valueParameter.length);
                            for (let i = 0; i < object.valueParameter.length; ++i) {
                                if (!$util.isObject(object.valueParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.valueParameter: object expected");
                                message.valueParameter[i] = $root.org.jetbrains.kotlin.metadata.ValueParameter.fromObject(object.valueParameter[i], _depth + 1);
                            }
                        }
                        if (object.versionRequirement) {
                            if (!$Array.isArray(object.versionRequirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.versionRequirement: array expected");
                            message.versionRequirement = $Array(object.versionRequirement.length);
                            for (let i = 0; i < object.versionRequirement.length; ++i)
                                message.versionRequirement[i] = object.versionRequirement[i] | 0;
                        }
                        if (object.compilerPluginData) {
                            if (!$Array.isArray(object.compilerPluginData))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.compilerPluginData: array expected");
                            message.compilerPluginData = $Array(object.compilerPluginData.length);
                            for (let i = 0; i < object.compilerPluginData.length; ++i) {
                                if (!$util.isObject(object.compilerPluginData[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.compilerPluginData: object expected");
                                message.compilerPluginData[i] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.fromObject(object.compilerPluginData[i], _depth + 1);
                            }
                        }
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Constructor.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Constructor message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Constructor} message Constructor
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Constructor.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.valueParameter = [];
                            object.annotation = [];
                            object.versionRequirement = [];
                            object.compilerPluginData = [];
                        }
                        if (options.defaults)
                            object.flags = 6;
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.valueParameter && message.valueParameter.length) {
                            object.valueParameter = $Array(message.valueParameter.length);
                            for (let j = 0; j < message.valueParameter.length; ++j)
                                object.valueParameter[j] = $root.org.jetbrains.kotlin.metadata.ValueParameter.toObject(message.valueParameter[j], options, _depth + 1);
                        }
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.versionRequirement && message.versionRequirement.length) {
                            object.versionRequirement = $Array(message.versionRequirement.length);
                            for (let j = 0; j < message.versionRequirement.length; ++j)
                                object.versionRequirement[j] = message.versionRequirement[j];
                        }
                        if (message.compilerPluginData && message.compilerPluginData.length) {
                            object.compilerPluginData = $Array(message.compilerPluginData.length);
                            for (let j = 0; j < message.compilerPluginData.length; ++j)
                                object.compilerPluginData[j] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.toObject(message.compilerPluginData[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Constructor to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Constructor.prototype.toJSON = function() {
                        return Constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Constructor
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Constructor
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Constructor.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Constructor";
                    };

                    return Constructor;
                })();

                metadata.Function = (function() {

                    /**
                     * Properties of a Function.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Function.$Properties
                     * @property {number|null} [flags] Function flags
                     * @property {number|null} [oldFlags] Function oldFlags
                     * @property {number} name Function name
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [returnType] Function returnType
                     * @property {number|null} [returnTypeId] Function returnTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>|null} [typeParameter] Function typeParameter
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [receiverType] Function receiverType
                     * @property {number|null} [receiverTypeId] Function receiverTypeId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [companionExtensionReceiverType] Function companionExtensionReceiverType
                     * @property {number|null} [companionExtensionReceiverTypeId] Function companionExtensionReceiverTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [contextReceiverType] Function contextReceiverType
                     * @property {Array.<number>|null} [contextReceiverTypeId] Function contextReceiverTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>|null} [contextParameter] Function contextParameter
                     * @property {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>|null} [valueParameter] Function valueParameter
                     * @property {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null} [typeTable] Function typeTable
                     * @property {Array.<number>|null} [versionRequirement] Function versionRequirement
                     * @property {org.jetbrains.kotlin.metadata.Contract.$Properties|null} [contract] Function contract
                     * @property {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>|null} [compilerPluginData] Function compilerPluginData
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Function annotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [extensionReceiverAnnotation] Function extensionReceiverAnnotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Function.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IFunction
                     * @augments org.jetbrains.kotlin.metadata.Function.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Function.$Properties instead.
                     */

                    /**
                     * Shape of a Function.
                     * @typedef {org.jetbrains.kotlin.metadata.Function.$Properties} org.jetbrains.kotlin.metadata.Function.$Shape
                     */

                    /**
                     * Constructs a new Function.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Function.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Function.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Function = function (properties) {
                        this.typeParameter = [];
                        this.contextReceiverType = [];
                        this.contextReceiverTypeId = [];
                        this.contextParameter = [];
                        this.valueParameter = [];
                        this.versionRequirement = [];
                        this.compilerPluginData = [];
                        this.annotation = [];
                        this.extensionReceiverAnnotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Function flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.flags = 6;

                    /**
                     * Function oldFlags.
                     * @member {number} oldFlags
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.oldFlags = 6;

                    /**
                     * Function name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.name = 0;

                    /**
                     * Function returnType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} returnType
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.returnType = null;

                    /**
                     * Function returnTypeId.
                     * @member {number} returnTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.returnTypeId = 0;

                    /**
                     * Function typeParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>} typeParameter
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.typeParameter = $util.emptyArray;

                    /**
                     * Function receiverType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} receiverType
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.receiverType = null;

                    /**
                     * Function receiverTypeId.
                     * @member {number} receiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.receiverTypeId = 0;

                    /**
                     * Function companionExtensionReceiverType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} companionExtensionReceiverType
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.companionExtensionReceiverType = null;

                    /**
                     * Function companionExtensionReceiverTypeId.
                     * @member {number} companionExtensionReceiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.companionExtensionReceiverTypeId = 0;

                    /**
                     * Function contextReceiverType.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} contextReceiverType
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.contextReceiverType = $util.emptyArray;

                    /**
                     * Function contextReceiverTypeId.
                     * @member {Array.<number>} contextReceiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.contextReceiverTypeId = $util.emptyArray;

                    /**
                     * Function contextParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>} contextParameter
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.contextParameter = $util.emptyArray;

                    /**
                     * Function valueParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>} valueParameter
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.valueParameter = $util.emptyArray;

                    /**
                     * Function typeTable.
                     * @member {org.jetbrains.kotlin.metadata.TypeTable.$Properties|null|undefined} typeTable
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.typeTable = null;

                    /**
                     * Function versionRequirement.
                     * @member {Array.<number>} versionRequirement
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.versionRequirement = $util.emptyArray;

                    /**
                     * Function contract.
                     * @member {org.jetbrains.kotlin.metadata.Contract.$Properties|null|undefined} contract
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.contract = null;

                    /**
                     * Function compilerPluginData.
                     * @member {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>} compilerPluginData
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.compilerPluginData = $util.emptyArray;

                    /**
                     * Function annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.annotation = $util.emptyArray;

                    /**
                     * Function extensionReceiverAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} extensionReceiverAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     */
                    Function.prototype.extensionReceiverAnnotation = $util.emptyArray;

                    /**
                     * Decodes a Function message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape} Function
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Function.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Function();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 9: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.oldFlags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    message.returnType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.returnType);
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 0)
                                        break;
                                    message.returnTypeId = reader.int32();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeParameter && message.typeParameter.length))
                                        message.typeParameter = [];
                                    message.typeParameter.push($root.org.jetbrains.kotlin.metadata.TypeParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    message.receiverType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.receiverType);
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 0)
                                        break;
                                    message.receiverTypeId = reader.int32();
                                    continue;
                                }
                            case 14: {
                                    if (wireType !== 2)
                                        break;
                                    message.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.companionExtensionReceiverType);
                                    continue;
                                }
                            case 15: {
                                    if (wireType !== 0)
                                        break;
                                    message.companionExtensionReceiverTypeId = reader.int32();
                                    continue;
                                }
                            case 10: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.contextReceiverType && message.contextReceiverType.length))
                                        message.contextReceiverType = [];
                                    message.contextReceiverType.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 11: {
                                    if (wireType === 2) {
                                        if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                            message.contextReceiverTypeId = [];
                                        reader.int32s(message.contextReceiverTypeId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                        message.contextReceiverTypeId = [];
                                    message.contextReceiverTypeId.push(reader.int32());
                                    continue;
                                }
                            case 13: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.contextParameter && message.contextParameter.length))
                                        message.contextParameter = [];
                                    message.contextParameter.push($root.org.jetbrains.kotlin.metadata.ValueParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.valueParameter && message.valueParameter.length))
                                        message.valueParameter = [];
                                    message.valueParameter.push($root.org.jetbrains.kotlin.metadata.ValueParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 30: {
                                    if (wireType !== 2)
                                        break;
                                    message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.decode(reader, reader.size(), $undefined, _depth + 1, message.typeTable);
                                    continue;
                                }
                            case 31: {
                                    if (wireType === 2) {
                                        if (!(message.versionRequirement && message.versionRequirement.length))
                                            message.versionRequirement = [];
                                        reader.int32s(message.versionRequirement);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.versionRequirement && message.versionRequirement.length))
                                        message.versionRequirement = [];
                                    message.versionRequirement.push(reader.int32());
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    message.contract = $root.org.jetbrains.kotlin.metadata.Contract.decode(reader, reader.size(), $undefined, _depth + 1, message.contract);
                                    continue;
                                }
                            case 33: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.compilerPluginData && message.compilerPluginData.length))
                                        message.compilerPluginData = [];
                                    message.compilerPluginData.push($root.org.jetbrains.kotlin.metadata.CompilerPluginData.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 12: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 34: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.extensionReceiverAnnotation && message.extensionReceiverAnnotation.length))
                                        message.extensionReceiverAnnotation = [];
                                    message.extensionReceiverAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "name"))
                            throw $util.ProtocolError("missing required 'name'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a Function message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape} Function
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Function.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Function message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Function} Function
                     */
                    Function.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Function)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Function: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Function();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.oldFlags != null)
                            message.oldFlags = object.oldFlags | 0;
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.returnType != null) {
                            if (!$util.isObject(object.returnType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.returnType: object expected");
                            message.returnType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.returnType, _depth + 1);
                        }
                        if (object.returnTypeId != null)
                            message.returnTypeId = object.returnTypeId | 0;
                        if (object.typeParameter) {
                            if (!$Array.isArray(object.typeParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.typeParameter: array expected");
                            message.typeParameter = $Array(object.typeParameter.length);
                            for (let i = 0; i < object.typeParameter.length; ++i) {
                                if (!$util.isObject(object.typeParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.typeParameter: object expected");
                                message.typeParameter[i] = $root.org.jetbrains.kotlin.metadata.TypeParameter.fromObject(object.typeParameter[i], _depth + 1);
                            }
                        }
                        if (object.receiverType != null) {
                            if (!$util.isObject(object.receiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.receiverType: object expected");
                            message.receiverType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.receiverType, _depth + 1);
                        }
                        if (object.receiverTypeId != null)
                            message.receiverTypeId = object.receiverTypeId | 0;
                        if (object.companionExtensionReceiverType != null) {
                            if (!$util.isObject(object.companionExtensionReceiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.companionExtensionReceiverType: object expected");
                            message.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.companionExtensionReceiverType, _depth + 1);
                        }
                        if (object.companionExtensionReceiverTypeId != null)
                            message.companionExtensionReceiverTypeId = object.companionExtensionReceiverTypeId | 0;
                        if (object.contextReceiverType) {
                            if (!$Array.isArray(object.contextReceiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contextReceiverType: array expected");
                            message.contextReceiverType = $Array(object.contextReceiverType.length);
                            for (let i = 0; i < object.contextReceiverType.length; ++i) {
                                if (!$util.isObject(object.contextReceiverType[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contextReceiverType: object expected");
                                message.contextReceiverType[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.contextReceiverType[i], _depth + 1);
                            }
                        }
                        if (object.contextReceiverTypeId) {
                            if (!$Array.isArray(object.contextReceiverTypeId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contextReceiverTypeId: array expected");
                            message.contextReceiverTypeId = $Array(object.contextReceiverTypeId.length);
                            for (let i = 0; i < object.contextReceiverTypeId.length; ++i)
                                message.contextReceiverTypeId[i] = object.contextReceiverTypeId[i] | 0;
                        }
                        if (object.contextParameter) {
                            if (!$Array.isArray(object.contextParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contextParameter: array expected");
                            message.contextParameter = $Array(object.contextParameter.length);
                            for (let i = 0; i < object.contextParameter.length; ++i) {
                                if (!$util.isObject(object.contextParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contextParameter: object expected");
                                message.contextParameter[i] = $root.org.jetbrains.kotlin.metadata.ValueParameter.fromObject(object.contextParameter[i], _depth + 1);
                            }
                        }
                        if (object.valueParameter) {
                            if (!$Array.isArray(object.valueParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.valueParameter: array expected");
                            message.valueParameter = $Array(object.valueParameter.length);
                            for (let i = 0; i < object.valueParameter.length; ++i) {
                                if (!$util.isObject(object.valueParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.valueParameter: object expected");
                                message.valueParameter[i] = $root.org.jetbrains.kotlin.metadata.ValueParameter.fromObject(object.valueParameter[i], _depth + 1);
                            }
                        }
                        if (object.typeTable != null) {
                            if (!$util.isObject(object.typeTable))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.typeTable: object expected");
                            message.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.fromObject(object.typeTable, _depth + 1);
                        }
                        if (object.versionRequirement) {
                            if (!$Array.isArray(object.versionRequirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.versionRequirement: array expected");
                            message.versionRequirement = $Array(object.versionRequirement.length);
                            for (let i = 0; i < object.versionRequirement.length; ++i)
                                message.versionRequirement[i] = object.versionRequirement[i] | 0;
                        }
                        if (object.contract != null) {
                            if (!$util.isObject(object.contract))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.contract: object expected");
                            message.contract = $root.org.jetbrains.kotlin.metadata.Contract.fromObject(object.contract, _depth + 1);
                        }
                        if (object.compilerPluginData) {
                            if (!$Array.isArray(object.compilerPluginData))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.compilerPluginData: array expected");
                            message.compilerPluginData = $Array(object.compilerPluginData.length);
                            for (let i = 0; i < object.compilerPluginData.length; ++i) {
                                if (!$util.isObject(object.compilerPluginData[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.compilerPluginData: object expected");
                                message.compilerPluginData[i] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.fromObject(object.compilerPluginData[i], _depth + 1);
                            }
                        }
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        if (object.extensionReceiverAnnotation) {
                            if (!$Array.isArray(object.extensionReceiverAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Function.extensionReceiverAnnotation: array expected");
                            message.extensionReceiverAnnotation = $Array(object.extensionReceiverAnnotation.length);
                            for (let i = 0; i < object.extensionReceiverAnnotation.length; ++i) {
                                if (!$util.isObject(object.extensionReceiverAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Function.extensionReceiverAnnotation: object expected");
                                message.extensionReceiverAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.extensionReceiverAnnotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Function message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Function} message Function
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Function.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.typeParameter = [];
                            object.valueParameter = [];
                            object.contextReceiverType = [];
                            object.contextReceiverTypeId = [];
                            object.annotation = [];
                            object.contextParameter = [];
                            object.versionRequirement = [];
                            object.compilerPluginData = [];
                            object.extensionReceiverAnnotation = [];
                        }
                        if (options.defaults) {
                            object.oldFlags = 6;
                            object.name = 0;
                            object.returnType = null;
                            object.receiverType = null;
                            object.returnTypeId = 0;
                            object.receiverTypeId = 0;
                            object.flags = 6;
                            object.companionExtensionReceiverType = null;
                            object.companionExtensionReceiverTypeId = 0;
                            object.typeTable = null;
                            object.contract = null;
                        }
                        if (message.oldFlags != null && $Object.hasOwnProperty.call(message, "oldFlags"))
                            object.oldFlags = message.oldFlags;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.returnType != null && $Object.hasOwnProperty.call(message, "returnType"))
                            object.returnType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.returnType, options, _depth + 1);
                        if (message.typeParameter && message.typeParameter.length) {
                            object.typeParameter = $Array(message.typeParameter.length);
                            for (let j = 0; j < message.typeParameter.length; ++j)
                                object.typeParameter[j] = $root.org.jetbrains.kotlin.metadata.TypeParameter.toObject(message.typeParameter[j], options, _depth + 1);
                        }
                        if (message.receiverType != null && $Object.hasOwnProperty.call(message, "receiverType"))
                            object.receiverType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.receiverType, options, _depth + 1);
                        if (message.valueParameter && message.valueParameter.length) {
                            object.valueParameter = $Array(message.valueParameter.length);
                            for (let j = 0; j < message.valueParameter.length; ++j)
                                object.valueParameter[j] = $root.org.jetbrains.kotlin.metadata.ValueParameter.toObject(message.valueParameter[j], options, _depth + 1);
                        }
                        if (message.returnTypeId != null && $Object.hasOwnProperty.call(message, "returnTypeId"))
                            object.returnTypeId = message.returnTypeId;
                        if (message.receiverTypeId != null && $Object.hasOwnProperty.call(message, "receiverTypeId"))
                            object.receiverTypeId = message.receiverTypeId;
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.contextReceiverType && message.contextReceiverType.length) {
                            object.contextReceiverType = $Array(message.contextReceiverType.length);
                            for (let j = 0; j < message.contextReceiverType.length; ++j)
                                object.contextReceiverType[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.contextReceiverType[j], options, _depth + 1);
                        }
                        if (message.contextReceiverTypeId && message.contextReceiverTypeId.length) {
                            object.contextReceiverTypeId = $Array(message.contextReceiverTypeId.length);
                            for (let j = 0; j < message.contextReceiverTypeId.length; ++j)
                                object.contextReceiverTypeId[j] = message.contextReceiverTypeId[j];
                        }
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.contextParameter && message.contextParameter.length) {
                            object.contextParameter = $Array(message.contextParameter.length);
                            for (let j = 0; j < message.contextParameter.length; ++j)
                                object.contextParameter[j] = $root.org.jetbrains.kotlin.metadata.ValueParameter.toObject(message.contextParameter[j], options, _depth + 1);
                        }
                        if (message.companionExtensionReceiverType != null && $Object.hasOwnProperty.call(message, "companionExtensionReceiverType"))
                            object.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.companionExtensionReceiverType, options, _depth + 1);
                        if (message.companionExtensionReceiverTypeId != null && $Object.hasOwnProperty.call(message, "companionExtensionReceiverTypeId"))
                            object.companionExtensionReceiverTypeId = message.companionExtensionReceiverTypeId;
                        if (message.typeTable != null && $Object.hasOwnProperty.call(message, "typeTable"))
                            object.typeTable = $root.org.jetbrains.kotlin.metadata.TypeTable.toObject(message.typeTable, options, _depth + 1);
                        if (message.versionRequirement && message.versionRequirement.length) {
                            object.versionRequirement = $Array(message.versionRequirement.length);
                            for (let j = 0; j < message.versionRequirement.length; ++j)
                                object.versionRequirement[j] = message.versionRequirement[j];
                        }
                        if (message.contract != null && $Object.hasOwnProperty.call(message, "contract"))
                            object.contract = $root.org.jetbrains.kotlin.metadata.Contract.toObject(message.contract, options, _depth + 1);
                        if (message.compilerPluginData && message.compilerPluginData.length) {
                            object.compilerPluginData = $Array(message.compilerPluginData.length);
                            for (let j = 0; j < message.compilerPluginData.length; ++j)
                                object.compilerPluginData[j] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.toObject(message.compilerPluginData[j], options, _depth + 1);
                        }
                        if (message.extensionReceiverAnnotation && message.extensionReceiverAnnotation.length) {
                            object.extensionReceiverAnnotation = $Array(message.extensionReceiverAnnotation.length);
                            for (let j = 0; j < message.extensionReceiverAnnotation.length; ++j)
                                object.extensionReceiverAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.extensionReceiverAnnotation[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Function to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Function.prototype.toJSON = function() {
                        return Function.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Function
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Function
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Function.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Function";
                    };

                    return Function;
                })();

                metadata.Property = (function() {

                    /**
                     * Properties of a Property.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Property.$Properties
                     * @property {number|null} [flags] Property flags
                     * @property {number|null} [oldFlags] Property oldFlags
                     * @property {number} name Property name
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [returnType] Property returnType
                     * @property {number|null} [returnTypeId] Property returnTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>|null} [typeParameter] Property typeParameter
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [receiverType] Property receiverType
                     * @property {number|null} [receiverTypeId] Property receiverTypeId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [companionExtensionReceiverType] Property companionExtensionReceiverType
                     * @property {number|null} [companionExtensionReceiverTypeId] Property companionExtensionReceiverTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>|null} [contextReceiverType] Property contextReceiverType
                     * @property {Array.<number>|null} [contextReceiverTypeId] Property contextReceiverTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>|null} [contextParameter] Property contextParameter
                     * @property {org.jetbrains.kotlin.metadata.ValueParameter.$Properties|null} [setterValueParameter] Property setterValueParameter
                     * @property {number|null} [getterFlags] Property getterFlags
                     * @property {number|null} [setterFlags] Property setterFlags
                     * @property {Array.<number>|null} [versionRequirement] Property versionRequirement
                     * @property {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>|null} [compilerPluginData] Property compilerPluginData
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] Property annotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [getterAnnotation] Property getterAnnotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [setterAnnotation] Property setterAnnotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [extensionReceiverAnnotation] Property extensionReceiverAnnotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [backingFieldAnnotation] Property backingFieldAnnotation
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [delegateFieldAnnotation] Property delegateFieldAnnotation
                     * @property {org.jetbrains.kotlin.metadata.Contract.$Properties|null} [getterContract] Property getterContract
                     * @property {org.jetbrains.kotlin.metadata.Contract.$Properties|null} [setterContract] Property setterContract
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Property.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IProperty
                     * @augments org.jetbrains.kotlin.metadata.Property.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Property.$Properties instead.
                     */

                    /**
                     * Shape of a Property.
                     * @typedef {org.jetbrains.kotlin.metadata.Property.$Properties} org.jetbrains.kotlin.metadata.Property.$Shape
                     */

                    /**
                     * Constructs a new Property.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Property.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Property.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Property = function (properties) {
                        this.typeParameter = [];
                        this.contextReceiverType = [];
                        this.contextReceiverTypeId = [];
                        this.contextParameter = [];
                        this.versionRequirement = [];
                        this.compilerPluginData = [];
                        this.annotation = [];
                        this.getterAnnotation = [];
                        this.setterAnnotation = [];
                        this.extensionReceiverAnnotation = [];
                        this.backingFieldAnnotation = [];
                        this.delegateFieldAnnotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Property flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.flags = 518;

                    /**
                     * Property oldFlags.
                     * @member {number} oldFlags
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.oldFlags = 2054;

                    /**
                     * Property name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.name = 0;

                    /**
                     * Property returnType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} returnType
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.returnType = null;

                    /**
                     * Property returnTypeId.
                     * @member {number} returnTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.returnTypeId = 0;

                    /**
                     * Property typeParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>} typeParameter
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.typeParameter = $util.emptyArray;

                    /**
                     * Property receiverType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} receiverType
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.receiverType = null;

                    /**
                     * Property receiverTypeId.
                     * @member {number} receiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.receiverTypeId = 0;

                    /**
                     * Property companionExtensionReceiverType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} companionExtensionReceiverType
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.companionExtensionReceiverType = null;

                    /**
                     * Property companionExtensionReceiverTypeId.
                     * @member {number} companionExtensionReceiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.companionExtensionReceiverTypeId = 0;

                    /**
                     * Property contextReceiverType.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Type.$Properties>} contextReceiverType
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.contextReceiverType = $util.emptyArray;

                    /**
                     * Property contextReceiverTypeId.
                     * @member {Array.<number>} contextReceiverTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.contextReceiverTypeId = $util.emptyArray;

                    /**
                     * Property contextParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.ValueParameter.$Properties>} contextParameter
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.contextParameter = $util.emptyArray;

                    /**
                     * Property setterValueParameter.
                     * @member {org.jetbrains.kotlin.metadata.ValueParameter.$Properties|null|undefined} setterValueParameter
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.setterValueParameter = null;

                    /**
                     * Property getterFlags.
                     * @member {number} getterFlags
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.getterFlags = 0;

                    /**
                     * Property setterFlags.
                     * @member {number} setterFlags
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.setterFlags = 0;

                    /**
                     * Property versionRequirement.
                     * @member {Array.<number>} versionRequirement
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.versionRequirement = $util.emptyArray;

                    /**
                     * Property compilerPluginData.
                     * @member {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>} compilerPluginData
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.compilerPluginData = $util.emptyArray;

                    /**
                     * Property annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.annotation = $util.emptyArray;

                    /**
                     * Property getterAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} getterAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.getterAnnotation = $util.emptyArray;

                    /**
                     * Property setterAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} setterAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.setterAnnotation = $util.emptyArray;

                    /**
                     * Property extensionReceiverAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} extensionReceiverAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.extensionReceiverAnnotation = $util.emptyArray;

                    /**
                     * Property backingFieldAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} backingFieldAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.backingFieldAnnotation = $util.emptyArray;

                    /**
                     * Property delegateFieldAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} delegateFieldAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.delegateFieldAnnotation = $util.emptyArray;

                    /**
                     * Property getterContract.
                     * @member {org.jetbrains.kotlin.metadata.Contract.$Properties|null|undefined} getterContract
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.getterContract = null;

                    /**
                     * Property setterContract.
                     * @member {org.jetbrains.kotlin.metadata.Contract.$Properties|null|undefined} setterContract
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     */
                    Property.prototype.setterContract = null;

                    /**
                     * Decodes a Property message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape} Property
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Property.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Property();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 11: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.oldFlags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    message.returnType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.returnType);
                                    continue;
                                }
                            case 9: {
                                    if (wireType !== 0)
                                        break;
                                    message.returnTypeId = reader.int32();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeParameter && message.typeParameter.length))
                                        message.typeParameter = [];
                                    message.typeParameter.push($root.org.jetbrains.kotlin.metadata.TypeParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    message.receiverType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.receiverType);
                                    continue;
                                }
                            case 10: {
                                    if (wireType !== 0)
                                        break;
                                    message.receiverTypeId = reader.int32();
                                    continue;
                                }
                            case 18: {
                                    if (wireType !== 2)
                                        break;
                                    message.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.companionExtensionReceiverType);
                                    continue;
                                }
                            case 19: {
                                    if (wireType !== 0)
                                        break;
                                    message.companionExtensionReceiverTypeId = reader.int32();
                                    continue;
                                }
                            case 12: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.contextReceiverType && message.contextReceiverType.length))
                                        message.contextReceiverType = [];
                                    message.contextReceiverType.push($root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 13: {
                                    if (wireType === 2) {
                                        if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                            message.contextReceiverTypeId = [];
                                        reader.int32s(message.contextReceiverTypeId);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.contextReceiverTypeId && message.contextReceiverTypeId.length))
                                        message.contextReceiverTypeId = [];
                                    message.contextReceiverTypeId.push(reader.int32());
                                    continue;
                                }
                            case 17: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.contextParameter && message.contextParameter.length))
                                        message.contextParameter = [];
                                    message.contextParameter.push($root.org.jetbrains.kotlin.metadata.ValueParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 2)
                                        break;
                                    message.setterValueParameter = $root.org.jetbrains.kotlin.metadata.ValueParameter.decode(reader, reader.size(), $undefined, _depth + 1, message.setterValueParameter);
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 0)
                                        break;
                                    message.getterFlags = reader.int32();
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 0)
                                        break;
                                    message.setterFlags = reader.int32();
                                    continue;
                                }
                            case 31: {
                                    if (wireType === 2) {
                                        if (!(message.versionRequirement && message.versionRequirement.length))
                                            message.versionRequirement = [];
                                        reader.int32s(message.versionRequirement);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.versionRequirement && message.versionRequirement.length))
                                        message.versionRequirement = [];
                                    message.versionRequirement.push(reader.int32());
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.compilerPluginData && message.compilerPluginData.length))
                                        message.compilerPluginData = [];
                                    message.compilerPluginData.push($root.org.jetbrains.kotlin.metadata.CompilerPluginData.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 14: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 15: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.getterAnnotation && message.getterAnnotation.length))
                                        message.getterAnnotation = [];
                                    message.getterAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 16: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.setterAnnotation && message.setterAnnotation.length))
                                        message.setterAnnotation = [];
                                    message.setterAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 33: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.extensionReceiverAnnotation && message.extensionReceiverAnnotation.length))
                                        message.extensionReceiverAnnotation = [];
                                    message.extensionReceiverAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 34: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.backingFieldAnnotation && message.backingFieldAnnotation.length))
                                        message.backingFieldAnnotation = [];
                                    message.backingFieldAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 35: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.delegateFieldAnnotation && message.delegateFieldAnnotation.length))
                                        message.delegateFieldAnnotation = [];
                                    message.delegateFieldAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 40: {
                                    if (wireType !== 2)
                                        break;
                                    message.getterContract = $root.org.jetbrains.kotlin.metadata.Contract.decode(reader, reader.size(), $undefined, _depth + 1, message.getterContract);
                                    continue;
                                }
                            case 41: {
                                    if (wireType !== 2)
                                        break;
                                    message.setterContract = $root.org.jetbrains.kotlin.metadata.Contract.decode(reader, reader.size(), $undefined, _depth + 1, message.setterContract);
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "name"))
                            throw $util.ProtocolError("missing required 'name'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a Property message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape} Property
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Property.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Property message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Property} Property
                     */
                    Property.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Property)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Property: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Property();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.oldFlags != null)
                            message.oldFlags = object.oldFlags | 0;
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.returnType != null) {
                            if (!$util.isObject(object.returnType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.returnType: object expected");
                            message.returnType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.returnType, _depth + 1);
                        }
                        if (object.returnTypeId != null)
                            message.returnTypeId = object.returnTypeId | 0;
                        if (object.typeParameter) {
                            if (!$Array.isArray(object.typeParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.typeParameter: array expected");
                            message.typeParameter = $Array(object.typeParameter.length);
                            for (let i = 0; i < object.typeParameter.length; ++i) {
                                if (!$util.isObject(object.typeParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.typeParameter: object expected");
                                message.typeParameter[i] = $root.org.jetbrains.kotlin.metadata.TypeParameter.fromObject(object.typeParameter[i], _depth + 1);
                            }
                        }
                        if (object.receiverType != null) {
                            if (!$util.isObject(object.receiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.receiverType: object expected");
                            message.receiverType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.receiverType, _depth + 1);
                        }
                        if (object.receiverTypeId != null)
                            message.receiverTypeId = object.receiverTypeId | 0;
                        if (object.companionExtensionReceiverType != null) {
                            if (!$util.isObject(object.companionExtensionReceiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.companionExtensionReceiverType: object expected");
                            message.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.companionExtensionReceiverType, _depth + 1);
                        }
                        if (object.companionExtensionReceiverTypeId != null)
                            message.companionExtensionReceiverTypeId = object.companionExtensionReceiverTypeId | 0;
                        if (object.contextReceiverType) {
                            if (!$Array.isArray(object.contextReceiverType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.contextReceiverType: array expected");
                            message.contextReceiverType = $Array(object.contextReceiverType.length);
                            for (let i = 0; i < object.contextReceiverType.length; ++i) {
                                if (!$util.isObject(object.contextReceiverType[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.contextReceiverType: object expected");
                                message.contextReceiverType[i] = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.contextReceiverType[i], _depth + 1);
                            }
                        }
                        if (object.contextReceiverTypeId) {
                            if (!$Array.isArray(object.contextReceiverTypeId))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.contextReceiverTypeId: array expected");
                            message.contextReceiverTypeId = $Array(object.contextReceiverTypeId.length);
                            for (let i = 0; i < object.contextReceiverTypeId.length; ++i)
                                message.contextReceiverTypeId[i] = object.contextReceiverTypeId[i] | 0;
                        }
                        if (object.contextParameter) {
                            if (!$Array.isArray(object.contextParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.contextParameter: array expected");
                            message.contextParameter = $Array(object.contextParameter.length);
                            for (let i = 0; i < object.contextParameter.length; ++i) {
                                if (!$util.isObject(object.contextParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.contextParameter: object expected");
                                message.contextParameter[i] = $root.org.jetbrains.kotlin.metadata.ValueParameter.fromObject(object.contextParameter[i], _depth + 1);
                            }
                        }
                        if (object.setterValueParameter != null) {
                            if (!$util.isObject(object.setterValueParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.setterValueParameter: object expected");
                            message.setterValueParameter = $root.org.jetbrains.kotlin.metadata.ValueParameter.fromObject(object.setterValueParameter, _depth + 1);
                        }
                        if (object.getterFlags != null)
                            message.getterFlags = object.getterFlags | 0;
                        if (object.setterFlags != null)
                            message.setterFlags = object.setterFlags | 0;
                        if (object.versionRequirement) {
                            if (!$Array.isArray(object.versionRequirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.versionRequirement: array expected");
                            message.versionRequirement = $Array(object.versionRequirement.length);
                            for (let i = 0; i < object.versionRequirement.length; ++i)
                                message.versionRequirement[i] = object.versionRequirement[i] | 0;
                        }
                        if (object.compilerPluginData) {
                            if (!$Array.isArray(object.compilerPluginData))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.compilerPluginData: array expected");
                            message.compilerPluginData = $Array(object.compilerPluginData.length);
                            for (let i = 0; i < object.compilerPluginData.length; ++i) {
                                if (!$util.isObject(object.compilerPluginData[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.compilerPluginData: object expected");
                                message.compilerPluginData[i] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.fromObject(object.compilerPluginData[i], _depth + 1);
                            }
                        }
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        if (object.getterAnnotation) {
                            if (!$Array.isArray(object.getterAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.getterAnnotation: array expected");
                            message.getterAnnotation = $Array(object.getterAnnotation.length);
                            for (let i = 0; i < object.getterAnnotation.length; ++i) {
                                if (!$util.isObject(object.getterAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.getterAnnotation: object expected");
                                message.getterAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.getterAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.setterAnnotation) {
                            if (!$Array.isArray(object.setterAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.setterAnnotation: array expected");
                            message.setterAnnotation = $Array(object.setterAnnotation.length);
                            for (let i = 0; i < object.setterAnnotation.length; ++i) {
                                if (!$util.isObject(object.setterAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.setterAnnotation: object expected");
                                message.setterAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.setterAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.extensionReceiverAnnotation) {
                            if (!$Array.isArray(object.extensionReceiverAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.extensionReceiverAnnotation: array expected");
                            message.extensionReceiverAnnotation = $Array(object.extensionReceiverAnnotation.length);
                            for (let i = 0; i < object.extensionReceiverAnnotation.length; ++i) {
                                if (!$util.isObject(object.extensionReceiverAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.extensionReceiverAnnotation: object expected");
                                message.extensionReceiverAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.extensionReceiverAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.backingFieldAnnotation) {
                            if (!$Array.isArray(object.backingFieldAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.backingFieldAnnotation: array expected");
                            message.backingFieldAnnotation = $Array(object.backingFieldAnnotation.length);
                            for (let i = 0; i < object.backingFieldAnnotation.length; ++i) {
                                if (!$util.isObject(object.backingFieldAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.backingFieldAnnotation: object expected");
                                message.backingFieldAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.backingFieldAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.delegateFieldAnnotation) {
                            if (!$Array.isArray(object.delegateFieldAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.delegateFieldAnnotation: array expected");
                            message.delegateFieldAnnotation = $Array(object.delegateFieldAnnotation.length);
                            for (let i = 0; i < object.delegateFieldAnnotation.length; ++i) {
                                if (!$util.isObject(object.delegateFieldAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Property.delegateFieldAnnotation: object expected");
                                message.delegateFieldAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.delegateFieldAnnotation[i], _depth + 1);
                            }
                        }
                        if (object.getterContract != null) {
                            if (!$util.isObject(object.getterContract))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.getterContract: object expected");
                            message.getterContract = $root.org.jetbrains.kotlin.metadata.Contract.fromObject(object.getterContract, _depth + 1);
                        }
                        if (object.setterContract != null) {
                            if (!$util.isObject(object.setterContract))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Property.setterContract: object expected");
                            message.setterContract = $root.org.jetbrains.kotlin.metadata.Contract.fromObject(object.setterContract, _depth + 1);
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Property message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Property} message Property
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Property.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.typeParameter = [];
                            object.contextReceiverType = [];
                            object.contextReceiverTypeId = [];
                            object.annotation = [];
                            object.getterAnnotation = [];
                            object.setterAnnotation = [];
                            object.contextParameter = [];
                            object.versionRequirement = [];
                            object.compilerPluginData = [];
                            object.extensionReceiverAnnotation = [];
                            object.backingFieldAnnotation = [];
                            object.delegateFieldAnnotation = [];
                        }
                        if (options.defaults) {
                            object.oldFlags = 2054;
                            object.name = 0;
                            object.returnType = null;
                            object.receiverType = null;
                            object.setterValueParameter = null;
                            object.getterFlags = 0;
                            object.setterFlags = 0;
                            object.returnTypeId = 0;
                            object.receiverTypeId = 0;
                            object.flags = 518;
                            object.companionExtensionReceiverType = null;
                            object.companionExtensionReceiverTypeId = 0;
                            object.getterContract = null;
                            object.setterContract = null;
                        }
                        if (message.oldFlags != null && $Object.hasOwnProperty.call(message, "oldFlags"))
                            object.oldFlags = message.oldFlags;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.returnType != null && $Object.hasOwnProperty.call(message, "returnType"))
                            object.returnType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.returnType, options, _depth + 1);
                        if (message.typeParameter && message.typeParameter.length) {
                            object.typeParameter = $Array(message.typeParameter.length);
                            for (let j = 0; j < message.typeParameter.length; ++j)
                                object.typeParameter[j] = $root.org.jetbrains.kotlin.metadata.TypeParameter.toObject(message.typeParameter[j], options, _depth + 1);
                        }
                        if (message.receiverType != null && $Object.hasOwnProperty.call(message, "receiverType"))
                            object.receiverType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.receiverType, options, _depth + 1);
                        if (message.setterValueParameter != null && $Object.hasOwnProperty.call(message, "setterValueParameter"))
                            object.setterValueParameter = $root.org.jetbrains.kotlin.metadata.ValueParameter.toObject(message.setterValueParameter, options, _depth + 1);
                        if (message.getterFlags != null && $Object.hasOwnProperty.call(message, "getterFlags"))
                            object.getterFlags = message.getterFlags;
                        if (message.setterFlags != null && $Object.hasOwnProperty.call(message, "setterFlags"))
                            object.setterFlags = message.setterFlags;
                        if (message.returnTypeId != null && $Object.hasOwnProperty.call(message, "returnTypeId"))
                            object.returnTypeId = message.returnTypeId;
                        if (message.receiverTypeId != null && $Object.hasOwnProperty.call(message, "receiverTypeId"))
                            object.receiverTypeId = message.receiverTypeId;
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.contextReceiverType && message.contextReceiverType.length) {
                            object.contextReceiverType = $Array(message.contextReceiverType.length);
                            for (let j = 0; j < message.contextReceiverType.length; ++j)
                                object.contextReceiverType[j] = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.contextReceiverType[j], options, _depth + 1);
                        }
                        if (message.contextReceiverTypeId && message.contextReceiverTypeId.length) {
                            object.contextReceiverTypeId = $Array(message.contextReceiverTypeId.length);
                            for (let j = 0; j < message.contextReceiverTypeId.length; ++j)
                                object.contextReceiverTypeId[j] = message.contextReceiverTypeId[j];
                        }
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.getterAnnotation && message.getterAnnotation.length) {
                            object.getterAnnotation = $Array(message.getterAnnotation.length);
                            for (let j = 0; j < message.getterAnnotation.length; ++j)
                                object.getterAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.getterAnnotation[j], options, _depth + 1);
                        }
                        if (message.setterAnnotation && message.setterAnnotation.length) {
                            object.setterAnnotation = $Array(message.setterAnnotation.length);
                            for (let j = 0; j < message.setterAnnotation.length; ++j)
                                object.setterAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.setterAnnotation[j], options, _depth + 1);
                        }
                        if (message.contextParameter && message.contextParameter.length) {
                            object.contextParameter = $Array(message.contextParameter.length);
                            for (let j = 0; j < message.contextParameter.length; ++j)
                                object.contextParameter[j] = $root.org.jetbrains.kotlin.metadata.ValueParameter.toObject(message.contextParameter[j], options, _depth + 1);
                        }
                        if (message.companionExtensionReceiverType != null && $Object.hasOwnProperty.call(message, "companionExtensionReceiverType"))
                            object.companionExtensionReceiverType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.companionExtensionReceiverType, options, _depth + 1);
                        if (message.companionExtensionReceiverTypeId != null && $Object.hasOwnProperty.call(message, "companionExtensionReceiverTypeId"))
                            object.companionExtensionReceiverTypeId = message.companionExtensionReceiverTypeId;
                        if (message.versionRequirement && message.versionRequirement.length) {
                            object.versionRequirement = $Array(message.versionRequirement.length);
                            for (let j = 0; j < message.versionRequirement.length; ++j)
                                object.versionRequirement[j] = message.versionRequirement[j];
                        }
                        if (message.compilerPluginData && message.compilerPluginData.length) {
                            object.compilerPluginData = $Array(message.compilerPluginData.length);
                            for (let j = 0; j < message.compilerPluginData.length; ++j)
                                object.compilerPluginData[j] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.toObject(message.compilerPluginData[j], options, _depth + 1);
                        }
                        if (message.extensionReceiverAnnotation && message.extensionReceiverAnnotation.length) {
                            object.extensionReceiverAnnotation = $Array(message.extensionReceiverAnnotation.length);
                            for (let j = 0; j < message.extensionReceiverAnnotation.length; ++j)
                                object.extensionReceiverAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.extensionReceiverAnnotation[j], options, _depth + 1);
                        }
                        if (message.backingFieldAnnotation && message.backingFieldAnnotation.length) {
                            object.backingFieldAnnotation = $Array(message.backingFieldAnnotation.length);
                            for (let j = 0; j < message.backingFieldAnnotation.length; ++j)
                                object.backingFieldAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.backingFieldAnnotation[j], options, _depth + 1);
                        }
                        if (message.delegateFieldAnnotation && message.delegateFieldAnnotation.length) {
                            object.delegateFieldAnnotation = $Array(message.delegateFieldAnnotation.length);
                            for (let j = 0; j < message.delegateFieldAnnotation.length; ++j)
                                object.delegateFieldAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.delegateFieldAnnotation[j], options, _depth + 1);
                        }
                        if (message.getterContract != null && $Object.hasOwnProperty.call(message, "getterContract"))
                            object.getterContract = $root.org.jetbrains.kotlin.metadata.Contract.toObject(message.getterContract, options, _depth + 1);
                        if (message.setterContract != null && $Object.hasOwnProperty.call(message, "setterContract"))
                            object.setterContract = $root.org.jetbrains.kotlin.metadata.Contract.toObject(message.setterContract, options, _depth + 1);
                        return object;
                    };

                    /**
                     * Converts this Property to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Property.prototype.toJSON = function() {
                        return Property.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Property
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Property
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Property.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Property";
                    };

                    return Property;
                })();

                metadata.ValueParameter = (function() {

                    /**
                     * Properties of a ValueParameter.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.ValueParameter.$Properties
                     * @property {number|null} [flags] ValueParameter flags
                     * @property {number} name ValueParameter name
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [type] ValueParameter type
                     * @property {number|null} [typeId] ValueParameter typeId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [varargElementType] ValueParameter varargElementType
                     * @property {number|null} [varargElementTypeId] ValueParameter varargElementTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] ValueParameter annotation
                     * @property {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties|null} [annotationParameterDefaultValue] ValueParameter annotationParameterDefaultValue
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [equalityBoundType] ValueParameter equalityBoundType
                     * @property {number|null} [equalityBoundTypeId] ValueParameter equalityBoundTypeId
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a ValueParameter.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IValueParameter
                     * @augments org.jetbrains.kotlin.metadata.ValueParameter.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.ValueParameter.$Properties instead.
                     */

                    /**
                     * Shape of a ValueParameter.
                     * @typedef {org.jetbrains.kotlin.metadata.ValueParameter.$Properties} org.jetbrains.kotlin.metadata.ValueParameter.$Shape
                     */

                    /**
                     * Constructs a new ValueParameter.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a ValueParameter.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.ValueParameter.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const ValueParameter = function (properties) {
                        this.annotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * ValueParameter flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.flags = 0;

                    /**
                     * ValueParameter name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.name = 0;

                    /**
                     * ValueParameter type.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} type
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.type = null;

                    /**
                     * ValueParameter typeId.
                     * @member {number} typeId
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.typeId = 0;

                    /**
                     * ValueParameter varargElementType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} varargElementType
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.varargElementType = null;

                    /**
                     * ValueParameter varargElementTypeId.
                     * @member {number} varargElementTypeId
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.varargElementTypeId = 0;

                    /**
                     * ValueParameter annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.annotation = $util.emptyArray;

                    /**
                     * ValueParameter annotationParameterDefaultValue.
                     * @member {org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties|null|undefined} annotationParameterDefaultValue
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.annotationParameterDefaultValue = null;

                    /**
                     * ValueParameter equalityBoundType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} equalityBoundType
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.equalityBoundType = null;

                    /**
                     * ValueParameter equalityBoundTypeId.
                     * @member {number} equalityBoundTypeId
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     */
                    ValueParameter.prototype.equalityBoundTypeId = 0;

                    /**
                     * Decodes a ValueParameter message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape} ValueParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ValueParameter.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.ValueParameter();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    message.type = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.type);
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 0)
                                        break;
                                    message.typeId = reader.int32();
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    message.varargElementType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.varargElementType);
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 0)
                                        break;
                                    message.varargElementTypeId = reader.int32();
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 2)
                                        break;
                                    message.annotationParameterDefaultValue = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.decode(reader, reader.size(), $undefined, _depth + 1, message.annotationParameterDefaultValue);
                                    continue;
                                }
                            case 9: {
                                    if (wireType !== 2)
                                        break;
                                    message.equalityBoundType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.equalityBoundType);
                                    continue;
                                }
                            case 10: {
                                    if (wireType !== 0)
                                        break;
                                    message.equalityBoundTypeId = reader.int32();
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "name"))
                            throw $util.ProtocolError("missing required 'name'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a ValueParameter message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape} ValueParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ValueParameter.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a ValueParameter message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.ValueParameter} ValueParameter
                     */
                    ValueParameter.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.ValueParameter)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.ValueParameter();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.type != null) {
                            if (!$util.isObject(object.type))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.type: object expected");
                            message.type = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.type, _depth + 1);
                        }
                        if (object.typeId != null)
                            message.typeId = object.typeId | 0;
                        if (object.varargElementType != null) {
                            if (!$util.isObject(object.varargElementType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.varargElementType: object expected");
                            message.varargElementType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.varargElementType, _depth + 1);
                        }
                        if (object.varargElementTypeId != null)
                            message.varargElementTypeId = object.varargElementTypeId | 0;
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        if (object.annotationParameterDefaultValue != null) {
                            if (!$util.isObject(object.annotationParameterDefaultValue))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.annotationParameterDefaultValue: object expected");
                            message.annotationParameterDefaultValue = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.fromObject(object.annotationParameterDefaultValue, _depth + 1);
                        }
                        if (object.equalityBoundType != null) {
                            if (!$util.isObject(object.equalityBoundType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.ValueParameter.equalityBoundType: object expected");
                            message.equalityBoundType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.equalityBoundType, _depth + 1);
                        }
                        if (object.equalityBoundTypeId != null)
                            message.equalityBoundTypeId = object.equalityBoundTypeId | 0;
                        return message;
                    };

                    /**
                     * Creates a plain object from a ValueParameter message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.ValueParameter} message ValueParameter
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ValueParameter.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.annotation = [];
                        if (options.defaults) {
                            object.flags = 0;
                            object.name = 0;
                            object.type = null;
                            object.varargElementType = null;
                            object.typeId = 0;
                            object.varargElementTypeId = 0;
                            object.annotationParameterDefaultValue = null;
                            object.equalityBoundType = null;
                            object.equalityBoundTypeId = 0;
                        }
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                            object.type = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.type, options, _depth + 1);
                        if (message.varargElementType != null && $Object.hasOwnProperty.call(message, "varargElementType"))
                            object.varargElementType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.varargElementType, options, _depth + 1);
                        if (message.typeId != null && $Object.hasOwnProperty.call(message, "typeId"))
                            object.typeId = message.typeId;
                        if (message.varargElementTypeId != null && $Object.hasOwnProperty.call(message, "varargElementTypeId"))
                            object.varargElementTypeId = message.varargElementTypeId;
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.annotationParameterDefaultValue != null && $Object.hasOwnProperty.call(message, "annotationParameterDefaultValue"))
                            object.annotationParameterDefaultValue = $root.org.jetbrains.kotlin.metadata.Annotation.Argument.Value.toObject(message.annotationParameterDefaultValue, options, _depth + 1);
                        if (message.equalityBoundType != null && $Object.hasOwnProperty.call(message, "equalityBoundType"))
                            object.equalityBoundType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.equalityBoundType, options, _depth + 1);
                        if (message.equalityBoundTypeId != null && $Object.hasOwnProperty.call(message, "equalityBoundTypeId"))
                            object.equalityBoundTypeId = message.equalityBoundTypeId;
                        return object;
                    };

                    /**
                     * Converts this ValueParameter to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ValueParameter.prototype.toJSON = function() {
                        return ValueParameter.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for ValueParameter
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.ValueParameter
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    ValueParameter.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.ValueParameter";
                    };

                    return ValueParameter;
                })();

                metadata.TypeAlias = (function() {

                    /**
                     * Properties of a TypeAlias.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.TypeAlias.$Properties
                     * @property {number|null} [flags] TypeAlias flags
                     * @property {number} name TypeAlias name
                     * @property {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>|null} [typeParameter] TypeAlias typeParameter
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [underlyingType] TypeAlias underlyingType
                     * @property {number|null} [underlyingTypeId] TypeAlias underlyingTypeId
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [expandedType] TypeAlias expandedType
                     * @property {number|null} [expandedTypeId] TypeAlias expandedTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] TypeAlias annotation
                     * @property {Array.<number>|null} [versionRequirement] TypeAlias versionRequirement
                     * @property {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>|null} [compilerPluginData] TypeAlias compilerPluginData
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a TypeAlias.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface ITypeAlias
                     * @augments org.jetbrains.kotlin.metadata.TypeAlias.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.TypeAlias.$Properties instead.
                     */

                    /**
                     * Shape of a TypeAlias.
                     * @typedef {org.jetbrains.kotlin.metadata.TypeAlias.$Properties} org.jetbrains.kotlin.metadata.TypeAlias.$Shape
                     */

                    /**
                     * Constructs a new TypeAlias.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a TypeAlias.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.TypeAlias.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const TypeAlias = function (properties) {
                        this.typeParameter = [];
                        this.annotation = [];
                        this.versionRequirement = [];
                        this.compilerPluginData = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * TypeAlias flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.flags = 6;

                    /**
                     * TypeAlias name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.name = 0;

                    /**
                     * TypeAlias typeParameter.
                     * @member {Array.<org.jetbrains.kotlin.metadata.TypeParameter.$Properties>} typeParameter
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.typeParameter = $util.emptyArray;

                    /**
                     * TypeAlias underlyingType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} underlyingType
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.underlyingType = null;

                    /**
                     * TypeAlias underlyingTypeId.
                     * @member {number} underlyingTypeId
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.underlyingTypeId = 0;

                    /**
                     * TypeAlias expandedType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} expandedType
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.expandedType = null;

                    /**
                     * TypeAlias expandedTypeId.
                     * @member {number} expandedTypeId
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.expandedTypeId = 0;

                    /**
                     * TypeAlias annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.annotation = $util.emptyArray;

                    /**
                     * TypeAlias versionRequirement.
                     * @member {Array.<number>} versionRequirement
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.versionRequirement = $util.emptyArray;

                    /**
                     * TypeAlias compilerPluginData.
                     * @member {Array.<org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties>} compilerPluginData
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     */
                    TypeAlias.prototype.compilerPluginData = $util.emptyArray;

                    /**
                     * Decodes a TypeAlias message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape} TypeAlias
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeAlias.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.TypeAlias();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.typeParameter && message.typeParameter.length))
                                        message.typeParameter = [];
                                    message.typeParameter.push($root.org.jetbrains.kotlin.metadata.TypeParameter.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    message.underlyingType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.underlyingType);
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 0)
                                        break;
                                    message.underlyingTypeId = reader.int32();
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 2)
                                        break;
                                    message.expandedType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.expandedType);
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 0)
                                        break;
                                    message.expandedTypeId = reader.int32();
                                    continue;
                                }
                            case 8: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 31: {
                                    if (wireType === 2) {
                                        if (!(message.versionRequirement && message.versionRequirement.length))
                                            message.versionRequirement = [];
                                        reader.int32s(message.versionRequirement);
                                        continue;
                                    }
                                    if (wireType !== 0)
                                        break;
                                    if (!(message.versionRequirement && message.versionRequirement.length))
                                        message.versionRequirement = [];
                                    message.versionRequirement.push(reader.int32());
                                    continue;
                                }
                            case 32: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.compilerPluginData && message.compilerPluginData.length))
                                        message.compilerPluginData = [];
                                    message.compilerPluginData.push($root.org.jetbrains.kotlin.metadata.CompilerPluginData.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "name"))
                            throw $util.ProtocolError("missing required 'name'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a TypeAlias message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape} TypeAlias
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TypeAlias.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a TypeAlias message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.TypeAlias} TypeAlias
                     */
                    TypeAlias.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.TypeAlias)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.TypeAlias();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.typeParameter) {
                            if (!$Array.isArray(object.typeParameter))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.typeParameter: array expected");
                            message.typeParameter = $Array(object.typeParameter.length);
                            for (let i = 0; i < object.typeParameter.length; ++i) {
                                if (!$util.isObject(object.typeParameter[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.typeParameter: object expected");
                                message.typeParameter[i] = $root.org.jetbrains.kotlin.metadata.TypeParameter.fromObject(object.typeParameter[i], _depth + 1);
                            }
                        }
                        if (object.underlyingType != null) {
                            if (!$util.isObject(object.underlyingType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.underlyingType: object expected");
                            message.underlyingType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.underlyingType, _depth + 1);
                        }
                        if (object.underlyingTypeId != null)
                            message.underlyingTypeId = object.underlyingTypeId | 0;
                        if (object.expandedType != null) {
                            if (!$util.isObject(object.expandedType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.expandedType: object expected");
                            message.expandedType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.expandedType, _depth + 1);
                        }
                        if (object.expandedTypeId != null)
                            message.expandedTypeId = object.expandedTypeId | 0;
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        if (object.versionRequirement) {
                            if (!$Array.isArray(object.versionRequirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.versionRequirement: array expected");
                            message.versionRequirement = $Array(object.versionRequirement.length);
                            for (let i = 0; i < object.versionRequirement.length; ++i)
                                message.versionRequirement[i] = object.versionRequirement[i] | 0;
                        }
                        if (object.compilerPluginData) {
                            if (!$Array.isArray(object.compilerPluginData))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.compilerPluginData: array expected");
                            message.compilerPluginData = $Array(object.compilerPluginData.length);
                            for (let i = 0; i < object.compilerPluginData.length; ++i) {
                                if (!$util.isObject(object.compilerPluginData[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.TypeAlias.compilerPluginData: object expected");
                                message.compilerPluginData[i] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.fromObject(object.compilerPluginData[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a TypeAlias message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.TypeAlias} message TypeAlias
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    TypeAlias.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.typeParameter = [];
                            object.annotation = [];
                            object.versionRequirement = [];
                            object.compilerPluginData = [];
                        }
                        if (options.defaults) {
                            object.flags = 6;
                            object.name = 0;
                            object.underlyingType = null;
                            object.underlyingTypeId = 0;
                            object.expandedType = null;
                            object.expandedTypeId = 0;
                        }
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.typeParameter && message.typeParameter.length) {
                            object.typeParameter = $Array(message.typeParameter.length);
                            for (let j = 0; j < message.typeParameter.length; ++j)
                                object.typeParameter[j] = $root.org.jetbrains.kotlin.metadata.TypeParameter.toObject(message.typeParameter[j], options, _depth + 1);
                        }
                        if (message.underlyingType != null && $Object.hasOwnProperty.call(message, "underlyingType"))
                            object.underlyingType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.underlyingType, options, _depth + 1);
                        if (message.underlyingTypeId != null && $Object.hasOwnProperty.call(message, "underlyingTypeId"))
                            object.underlyingTypeId = message.underlyingTypeId;
                        if (message.expandedType != null && $Object.hasOwnProperty.call(message, "expandedType"))
                            object.expandedType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.expandedType, options, _depth + 1);
                        if (message.expandedTypeId != null && $Object.hasOwnProperty.call(message, "expandedTypeId"))
                            object.expandedTypeId = message.expandedTypeId;
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        if (message.versionRequirement && message.versionRequirement.length) {
                            object.versionRequirement = $Array(message.versionRequirement.length);
                            for (let j = 0; j < message.versionRequirement.length; ++j)
                                object.versionRequirement[j] = message.versionRequirement[j];
                        }
                        if (message.compilerPluginData && message.compilerPluginData.length) {
                            object.compilerPluginData = $Array(message.compilerPluginData.length);
                            for (let j = 0; j < message.compilerPluginData.length; ++j)
                                object.compilerPluginData[j] = $root.org.jetbrains.kotlin.metadata.CompilerPluginData.toObject(message.compilerPluginData[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this TypeAlias to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    TypeAlias.prototype.toJSON = function() {
                        return TypeAlias.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for TypeAlias
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.TypeAlias
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    TypeAlias.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.TypeAlias";
                    };

                    return TypeAlias;
                })();

                metadata.EnumEntry = (function() {

                    /**
                     * Properties of an EnumEntry.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.EnumEntry.$Properties
                     * @property {number|null} [name] EnumEntry name
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [annotation] EnumEntry annotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of an EnumEntry.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IEnumEntry
                     * @augments org.jetbrains.kotlin.metadata.EnumEntry.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.EnumEntry.$Properties instead.
                     */

                    /**
                     * Shape of an EnumEntry.
                     * @typedef {org.jetbrains.kotlin.metadata.EnumEntry.$Properties} org.jetbrains.kotlin.metadata.EnumEntry.$Shape
                     */

                    /**
                     * Constructs a new EnumEntry.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents an EnumEntry.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.EnumEntry.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const EnumEntry = function (properties) {
                        this.annotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * EnumEntry name.
                     * @member {number} name
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @instance
                     */
                    EnumEntry.prototype.name = 0;

                    /**
                     * EnumEntry annotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} annotation
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @instance
                     */
                    EnumEntry.prototype.annotation = $util.emptyArray;

                    /**
                     * Decodes an EnumEntry message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape} EnumEntry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    EnumEntry.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.EnumEntry();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.name = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.annotation && message.annotation.length))
                                        message.annotation = [];
                                    message.annotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes an EnumEntry message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape} EnumEntry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    EnumEntry.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates an EnumEntry message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.EnumEntry} EnumEntry
                     */
                    EnumEntry.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.EnumEntry)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.EnumEntry: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.EnumEntry();
                        if (object.name != null)
                            message.name = object.name | 0;
                        if (object.annotation) {
                            if (!$Array.isArray(object.annotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.EnumEntry.annotation: array expected");
                            message.annotation = $Array(object.annotation.length);
                            for (let i = 0; i < object.annotation.length; ++i) {
                                if (!$util.isObject(object.annotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.EnumEntry.annotation: object expected");
                                message.annotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.annotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from an EnumEntry message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.EnumEntry} message EnumEntry
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    EnumEntry.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.annotation = [];
                        if (options.defaults)
                            object.name = 0;
                        if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                            object.name = message.name;
                        if (message.annotation && message.annotation.length) {
                            object.annotation = $Array(message.annotation.length);
                            for (let j = 0; j < message.annotation.length; ++j)
                                object.annotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.annotation[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this EnumEntry to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    EnumEntry.prototype.toJSON = function() {
                        return EnumEntry.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for EnumEntry
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.EnumEntry
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    EnumEntry.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.EnumEntry";
                    };

                    return EnumEntry;
                })();

                /**
                 * Modality enum.
                 * @name org.jetbrains.kotlin.metadata.Modality
                 * @enum {number}
                 * @property {number} FINAL=0 FINAL value
                 * @property {number} OPEN=1 OPEN value
                 * @property {number} ABSTRACT=2 ABSTRACT value
                 * @property {number} SEALED=3 SEALED value
                 */
                metadata.Modality = (function() {
                    const valuesById = $Object.create(null), values = $Object.create(valuesById);
                    values[valuesById[0] = "FINAL"] = 0;
                    values[valuesById[1] = "OPEN"] = 1;
                    values[valuesById[2] = "ABSTRACT"] = 2;
                    values[valuesById[3] = "SEALED"] = 3;
                    return values;
                })();

                /**
                 * Visibility enum.
                 * @name org.jetbrains.kotlin.metadata.Visibility
                 * @enum {number}
                 * @property {number} INTERNAL=0 INTERNAL value
                 * @property {number} PRIVATE=1 PRIVATE value
                 * @property {number} PROTECTED=2 PROTECTED value
                 * @property {number} PUBLIC=3 PUBLIC value
                 * @property {number} PRIVATE_TO_THIS=4 PRIVATE_TO_THIS value
                 * @property {number} LOCAL=5 LOCAL value
                 */
                metadata.Visibility = (function() {
                    const valuesById = $Object.create(null), values = $Object.create(valuesById);
                    values[valuesById[0] = "INTERNAL"] = 0;
                    values[valuesById[1] = "PRIVATE"] = 1;
                    values[valuesById[2] = "PROTECTED"] = 2;
                    values[valuesById[3] = "PUBLIC"] = 3;
                    values[valuesById[4] = "PRIVATE_TO_THIS"] = 4;
                    values[valuesById[5] = "LOCAL"] = 5;
                    return values;
                })();

                /**
                 * MemberKind enum.
                 * @name org.jetbrains.kotlin.metadata.MemberKind
                 * @enum {number}
                 * @property {number} DECLARATION=0 DECLARATION value
                 * @property {number} FAKE_OVERRIDE=1 FAKE_OVERRIDE value
                 * @property {number} DELEGATION=2 DELEGATION value
                 * @property {number} SYNTHESIZED=3 SYNTHESIZED value
                 */
                metadata.MemberKind = (function() {
                    const valuesById = $Object.create(null), values = $Object.create(valuesById);
                    values[valuesById[0] = "DECLARATION"] = 0;
                    values[valuesById[1] = "FAKE_OVERRIDE"] = 1;
                    values[valuesById[2] = "DELEGATION"] = 2;
                    values[valuesById[3] = "SYNTHESIZED"] = 3;
                    return values;
                })();

                /**
                 * ReturnValueStatus enum.
                 * @name org.jetbrains.kotlin.metadata.ReturnValueStatus
                 * @enum {number}
                 * @property {number} UNSPECIFIED=0 UNSPECIFIED value
                 * @property {number} MUST_USE=1 MUST_USE value
                 * @property {number} EXPLICITLY_IGNORABLE=2 EXPLICITLY_IGNORABLE value
                 */
                metadata.ReturnValueStatus = (function() {
                    const valuesById = $Object.create(null), values = $Object.create(valuesById);
                    values[valuesById[0] = "UNSPECIFIED"] = 0;
                    values[valuesById[1] = "MUST_USE"] = 1;
                    values[valuesById[2] = "EXPLICITLY_IGNORABLE"] = 2;
                    return values;
                })();

                metadata.VersionRequirement = (function() {

                    /**
                     * Properties of a VersionRequirement.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.VersionRequirement.$Properties
                     * @property {number|null} [version] VersionRequirement version
                     * @property {number|null} [versionFull] VersionRequirement versionFull
                     * @property {org.jetbrains.kotlin.metadata.VersionRequirement.Level|null} [level] VersionRequirement level
                     * @property {number|null} [errorCode] VersionRequirement errorCode
                     * @property {number|null} [message] VersionRequirement message
                     * @property {org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind|null} [versionKind] VersionRequirement versionKind
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a VersionRequirement.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IVersionRequirement
                     * @augments org.jetbrains.kotlin.metadata.VersionRequirement.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.VersionRequirement.$Properties instead.
                     */

                    /**
                     * Shape of a VersionRequirement.
                     * @typedef {org.jetbrains.kotlin.metadata.VersionRequirement.$Properties} org.jetbrains.kotlin.metadata.VersionRequirement.$Shape
                     */

                    /**
                     * Constructs a new VersionRequirement.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a VersionRequirement.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.VersionRequirement.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const VersionRequirement = function (properties) {
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * VersionRequirement version.
                     * @member {number} version
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.version = 0;

                    /**
                     * VersionRequirement versionFull.
                     * @member {number} versionFull
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.versionFull = 0;

                    /**
                     * VersionRequirement level.
                     * @member {org.jetbrains.kotlin.metadata.VersionRequirement.Level} level
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.level = 1;

                    /**
                     * VersionRequirement errorCode.
                     * @member {number} errorCode
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.errorCode = 0;

                    /**
                     * VersionRequirement message.
                     * @member {number} message
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.message = 0;

                    /**
                     * VersionRequirement versionKind.
                     * @member {org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind} versionKind
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     */
                    VersionRequirement.prototype.versionKind = 0;

                    /**
                     * Decodes a VersionRequirement message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape} VersionRequirement
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VersionRequirement.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message, value;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.VersionRequirement();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.version = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.versionFull = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.VersionRequirement.Level[value] !== $undefined)
                                        message.level = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    message.errorCode = reader.int32();
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 0)
                                        break;
                                    message.message = reader.int32();
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind[value] !== $undefined)
                                        message.versionKind = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a VersionRequirement message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape} VersionRequirement
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VersionRequirement.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a VersionRequirement message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirement} VersionRequirement
                     */
                    VersionRequirement.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.VersionRequirement)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.VersionRequirement: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.VersionRequirement();
                        if (object.version != null)
                            message.version = object.version | 0;
                        if (object.versionFull != null)
                            message.versionFull = object.versionFull | 0;
                        switch (object.level) {
                        case "WARNING":
                        case 0:
                            message.level = 0;
                            break;
                        case "ERROR":
                        case 1:
                            message.level = 1;
                            break;
                        case "HIDDEN":
                        case 2:
                            message.level = 2;
                            break;
                        default:
                        }
                        if (object.errorCode != null)
                            message.errorCode = object.errorCode | 0;
                        if (object.message != null)
                            message.message = object.message | 0;
                        switch (object.versionKind) {
                        case "LANGUAGE_VERSION":
                        case 0:
                            message.versionKind = 0;
                            break;
                        case "COMPILER_VERSION":
                        case 1:
                            message.versionKind = 1;
                            break;
                        case "API_VERSION":
                        case 2:
                            message.versionKind = 2;
                            break;
                        default:
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a VersionRequirement message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.VersionRequirement} message VersionRequirement
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    VersionRequirement.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.defaults) {
                            object.version = 0;
                            object.versionFull = 0;
                            object.level = options.enums === $String ? "ERROR" : 1;
                            object.errorCode = 0;
                            object.message = 0;
                            object.versionKind = options.enums === $String ? "LANGUAGE_VERSION" : 0;
                        }
                        if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                            object.version = message.version;
                        if (message.versionFull != null && $Object.hasOwnProperty.call(message, "versionFull"))
                            object.versionFull = message.versionFull;
                        if (message.level != null && $Object.hasOwnProperty.call(message, "level"))
                            object.level = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.VersionRequirement.Level[message.level] === $undefined ? message.level : $root.org.jetbrains.kotlin.metadata.VersionRequirement.Level[message.level] : message.level;
                        if (message.errorCode != null && $Object.hasOwnProperty.call(message, "errorCode"))
                            object.errorCode = message.errorCode;
                        if (message.message != null && $Object.hasOwnProperty.call(message, "message"))
                            object.message = message.message;
                        if (message.versionKind != null && $Object.hasOwnProperty.call(message, "versionKind"))
                            object.versionKind = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind[message.versionKind] === $undefined ? message.versionKind : $root.org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind[message.versionKind] : message.versionKind;
                        return object;
                    };

                    /**
                     * Converts this VersionRequirement to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    VersionRequirement.prototype.toJSON = function() {
                        return VersionRequirement.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for VersionRequirement
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirement
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    VersionRequirement.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.VersionRequirement";
                    };

                    /**
                     * Level enum.
                     * @name org.jetbrains.kotlin.metadata.VersionRequirement.Level
                     * @enum {number}
                     * @property {number} WARNING=0 WARNING value
                     * @property {number} ERROR=1 ERROR value
                     * @property {number} HIDDEN=2 HIDDEN value
                     */
                    VersionRequirement.Level = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "WARNING"] = 0;
                        values[valuesById[1] = "ERROR"] = 1;
                        values[valuesById[2] = "HIDDEN"] = 2;
                        return values;
                    })();

                    /**
                     * VersionKind enum.
                     * @name org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind
                     * @enum {number}
                     * @property {number} LANGUAGE_VERSION=0 LANGUAGE_VERSION value
                     * @property {number} COMPILER_VERSION=1 COMPILER_VERSION value
                     * @property {number} API_VERSION=2 API_VERSION value
                     */
                    VersionRequirement.VersionKind = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "LANGUAGE_VERSION"] = 0;
                        values[valuesById[1] = "COMPILER_VERSION"] = 1;
                        values[valuesById[2] = "API_VERSION"] = 2;
                        return values;
                    })();

                    return VersionRequirement;
                })();

                metadata.VersionRequirementTable = (function() {

                    /**
                     * Properties of a VersionRequirementTable.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.VersionRequirement.$Properties>|null} [requirement] VersionRequirementTable requirement
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a VersionRequirementTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IVersionRequirementTable
                     * @augments org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties instead.
                     */

                    /**
                     * Shape of a VersionRequirementTable.
                     * @typedef {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties} org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape
                     */

                    /**
                     * Constructs a new VersionRequirementTable.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a VersionRequirementTable.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const VersionRequirementTable = function (properties) {
                        this.requirement = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * VersionRequirementTable requirement.
                     * @member {Array.<org.jetbrains.kotlin.metadata.VersionRequirement.$Properties>} requirement
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @instance
                     */
                    VersionRequirementTable.prototype.requirement = $util.emptyArray;

                    /**
                     * Decodes a VersionRequirementTable message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape} VersionRequirementTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VersionRequirementTable.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.VersionRequirementTable();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.requirement && message.requirement.length))
                                        message.requirement = [];
                                    message.requirement.push($root.org.jetbrains.kotlin.metadata.VersionRequirement.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a VersionRequirementTable message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape} VersionRequirementTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VersionRequirementTable.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a VersionRequirementTable message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirementTable} VersionRequirementTable
                     */
                    VersionRequirementTable.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.VersionRequirementTable)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.VersionRequirementTable: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.VersionRequirementTable();
                        if (object.requirement) {
                            if (!$Array.isArray(object.requirement))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.VersionRequirementTable.requirement: array expected");
                            message.requirement = $Array(object.requirement.length);
                            for (let i = 0; i < object.requirement.length; ++i) {
                                if (!$util.isObject(object.requirement[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.VersionRequirementTable.requirement: object expected");
                                message.requirement[i] = $root.org.jetbrains.kotlin.metadata.VersionRequirement.fromObject(object.requirement[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a VersionRequirementTable message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.VersionRequirementTable} message VersionRequirementTable
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    VersionRequirementTable.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.requirement = [];
                        if (message.requirement && message.requirement.length) {
                            object.requirement = $Array(message.requirement.length);
                            for (let j = 0; j < message.requirement.length; ++j)
                                object.requirement[j] = $root.org.jetbrains.kotlin.metadata.VersionRequirement.toObject(message.requirement[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this VersionRequirementTable to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    VersionRequirementTable.prototype.toJSON = function() {
                        return VersionRequirementTable.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for VersionRequirementTable
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.VersionRequirementTable
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    VersionRequirementTable.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.VersionRequirementTable";
                    };

                    return VersionRequirementTable;
                })();

                metadata.PackageFragment = (function() {

                    /**
                     * Properties of a PackageFragment.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.PackageFragment.$Properties
                     * @property {org.jetbrains.kotlin.metadata.StringTable.$Properties|null} [strings] PackageFragment strings
                     * @property {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null} [qualifiedNames] PackageFragment qualifiedNames
                     * @property {org.jetbrains.kotlin.metadata.Package.$Properties|null} ["package"] PackageFragment package
                     * @property {Array.<org.jetbrains.kotlin.metadata.Class.$Properties>|null} ["class"] PackageFragment class
                     * @property {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>|null} [fileAnnotation] PackageFragment fileAnnotation
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a PackageFragment.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IPackageFragment
                     * @augments org.jetbrains.kotlin.metadata.PackageFragment.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.PackageFragment.$Properties instead.
                     */

                    /**
                     * Shape of a PackageFragment.
                     * @typedef {org.jetbrains.kotlin.metadata.PackageFragment.$Properties} org.jetbrains.kotlin.metadata.PackageFragment.$Shape
                     */

                    /**
                     * Constructs a new PackageFragment.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a PackageFragment.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.PackageFragment.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const PackageFragment = function (properties) {
                        this["class"] = [];
                        this.fileAnnotation = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * PackageFragment strings.
                     * @member {org.jetbrains.kotlin.metadata.StringTable.$Properties|null|undefined} strings
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     */
                    PackageFragment.prototype.strings = null;

                    /**
                     * PackageFragment qualifiedNames.
                     * @member {org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null|undefined} qualifiedNames
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     */
                    PackageFragment.prototype.qualifiedNames = null;

                    /**
                     * PackageFragment package.
                     * @member {org.jetbrains.kotlin.metadata.Package.$Properties|null|undefined} package
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     */
                    PackageFragment.prototype["package"] = null;

                    /**
                     * PackageFragment class.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Class.$Properties>} class
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     */
                    PackageFragment.prototype["class"] = $util.emptyArray;

                    /**
                     * PackageFragment fileAnnotation.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Annotation.$Properties>} fileAnnotation
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     */
                    PackageFragment.prototype.fileAnnotation = $util.emptyArray;

                    /**
                     * Decodes a PackageFragment message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape} PackageFragment
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    PackageFragment.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.PackageFragment();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    message.strings = $root.org.jetbrains.kotlin.metadata.StringTable.decode(reader, reader.size(), $undefined, _depth + 1, message.strings);
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    message.qualifiedNames = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.decode(reader, reader.size(), $undefined, _depth + 1, message.qualifiedNames);
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    message["package"] = $root.org.jetbrains.kotlin.metadata.Package.decode(reader, reader.size(), $undefined, _depth + 1, message["package"]);
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message["class"] && message["class"].length))
                                        message["class"] = [];
                                    message["class"].push($root.org.jetbrains.kotlin.metadata.Class.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.fileAnnotation && message.fileAnnotation.length))
                                        message.fileAnnotation = [];
                                    message.fileAnnotation.push($root.org.jetbrains.kotlin.metadata.Annotation.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a PackageFragment message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape} PackageFragment
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    PackageFragment.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a PackageFragment message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.PackageFragment} PackageFragment
                     */
                    PackageFragment.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.PackageFragment)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.PackageFragment();
                        if (object.strings != null) {
                            if (!$util.isObject(object.strings))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.strings: object expected");
                            message.strings = $root.org.jetbrains.kotlin.metadata.StringTable.fromObject(object.strings, _depth + 1);
                        }
                        if (object.qualifiedNames != null) {
                            if (!$util.isObject(object.qualifiedNames))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.qualifiedNames: object expected");
                            message.qualifiedNames = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.fromObject(object.qualifiedNames, _depth + 1);
                        }
                        if (object["package"] != null) {
                            if (!$util.isObject(object["package"]))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.package: object expected");
                            message["package"] = $root.org.jetbrains.kotlin.metadata.Package.fromObject(object["package"], _depth + 1);
                        }
                        if (object["class"]) {
                            if (!$Array.isArray(object["class"]))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.class: array expected");
                            message["class"] = $Array(object["class"].length);
                            for (let i = 0; i < object["class"].length; ++i) {
                                if (!$util.isObject(object["class"][i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.class: object expected");
                                message["class"][i] = $root.org.jetbrains.kotlin.metadata.Class.fromObject(object["class"][i], _depth + 1);
                            }
                        }
                        if (object.fileAnnotation) {
                            if (!$Array.isArray(object.fileAnnotation))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.fileAnnotation: array expected");
                            message.fileAnnotation = $Array(object.fileAnnotation.length);
                            for (let i = 0; i < object.fileAnnotation.length; ++i) {
                                if (!$util.isObject(object.fileAnnotation[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.PackageFragment.fileAnnotation: object expected");
                                message.fileAnnotation[i] = $root.org.jetbrains.kotlin.metadata.Annotation.fromObject(object.fileAnnotation[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a PackageFragment message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.PackageFragment} message PackageFragment
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    PackageFragment.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object["class"] = [];
                            object.fileAnnotation = [];
                        }
                        if (options.defaults) {
                            object.strings = null;
                            object.qualifiedNames = null;
                            object["package"] = null;
                        }
                        if (message.strings != null && $Object.hasOwnProperty.call(message, "strings"))
                            object.strings = $root.org.jetbrains.kotlin.metadata.StringTable.toObject(message.strings, options, _depth + 1);
                        if (message.qualifiedNames != null && $Object.hasOwnProperty.call(message, "qualifiedNames"))
                            object.qualifiedNames = $root.org.jetbrains.kotlin.metadata.QualifiedNameTable.toObject(message.qualifiedNames, options, _depth + 1);
                        if (message["package"] != null && $Object.hasOwnProperty.call(message, "package"))
                            object["package"] = $root.org.jetbrains.kotlin.metadata.Package.toObject(message["package"], options, _depth + 1);
                        if (message["class"] && message["class"].length) {
                            object["class"] = $Array(message["class"].length);
                            for (let j = 0; j < message["class"].length; ++j)
                                object["class"][j] = $root.org.jetbrains.kotlin.metadata.Class.toObject(message["class"][j], options, _depth + 1);
                        }
                        if (message.fileAnnotation && message.fileAnnotation.length) {
                            object.fileAnnotation = $Array(message.fileAnnotation.length);
                            for (let j = 0; j < message.fileAnnotation.length; ++j)
                                object.fileAnnotation[j] = $root.org.jetbrains.kotlin.metadata.Annotation.toObject(message.fileAnnotation[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this PackageFragment to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    PackageFragment.prototype.toJSON = function() {
                        return PackageFragment.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for PackageFragment
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.PackageFragment
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    PackageFragment.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.PackageFragment";
                    };

                    return PackageFragment;
                })();

                metadata.Contract = (function() {

                    /**
                     * Properties of a Contract.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Contract.$Properties
                     * @property {Array.<org.jetbrains.kotlin.metadata.Effect.$Properties>|null} [effect] Contract effect
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a Contract.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IContract
                     * @augments org.jetbrains.kotlin.metadata.Contract.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Contract.$Properties instead.
                     */

                    /**
                     * Shape of a Contract.
                     * @typedef {org.jetbrains.kotlin.metadata.Contract.$Properties} org.jetbrains.kotlin.metadata.Contract.$Shape
                     */

                    /**
                     * Constructs a new Contract.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a Contract.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Contract.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Contract = function (properties) {
                        this.effect = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Contract effect.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Effect.$Properties>} effect
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @instance
                     */
                    Contract.prototype.effect = $util.emptyArray;

                    /**
                     * Decodes a Contract message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape} Contract
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Contract.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Contract();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.effect && message.effect.length))
                                        message.effect = [];
                                    message.effect.push($root.org.jetbrains.kotlin.metadata.Effect.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes a Contract message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape} Contract
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Contract.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a Contract message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Contract} Contract
                     */
                    Contract.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Contract)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Contract: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Contract();
                        if (object.effect) {
                            if (!$Array.isArray(object.effect))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Contract.effect: array expected");
                            message.effect = $Array(object.effect.length);
                            for (let i = 0; i < object.effect.length; ++i) {
                                if (!$util.isObject(object.effect[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Contract.effect: object expected");
                                message.effect[i] = $root.org.jetbrains.kotlin.metadata.Effect.fromObject(object.effect[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from a Contract message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Contract} message Contract
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Contract.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.effect = [];
                        if (message.effect && message.effect.length) {
                            object.effect = $Array(message.effect.length);
                            for (let j = 0; j < message.effect.length; ++j)
                                object.effect[j] = $root.org.jetbrains.kotlin.metadata.Effect.toObject(message.effect[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Contract to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Contract.prototype.toJSON = function() {
                        return Contract.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Contract
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Contract
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Contract.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Contract";
                    };

                    return Contract;
                })();

                metadata.Effect = (function() {

                    /**
                     * Properties of an Effect.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Effect.$Properties
                     * @property {org.jetbrains.kotlin.metadata.Effect.EffectType|null} [effectType] Effect effectType
                     * @property {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>|null} [effectConstructorArgument] Effect effectConstructorArgument
                     * @property {org.jetbrains.kotlin.metadata.Expression.$Properties|null} [conclusionOfConditionalEffect] Effect conclusionOfConditionalEffect
                     * @property {org.jetbrains.kotlin.metadata.Effect.InvocationKind|null} [kind] Effect kind
                     * @property {org.jetbrains.kotlin.metadata.Effect.EffectConditionKind|null} [conditionKind] Effect conditionKind
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of an Effect.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IEffect
                     * @augments org.jetbrains.kotlin.metadata.Effect.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Effect.$Properties instead.
                     */

                    /**
                     * Shape of an Effect.
                     * @typedef {org.jetbrains.kotlin.metadata.Effect.$Properties} org.jetbrains.kotlin.metadata.Effect.$Shape
                     */

                    /**
                     * Constructs a new Effect.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents an Effect.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Effect.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Effect = function (properties) {
                        this.effectConstructorArgument = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Effect effectType.
                     * @member {org.jetbrains.kotlin.metadata.Effect.EffectType} effectType
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     */
                    Effect.prototype.effectType = 0;

                    /**
                     * Effect effectConstructorArgument.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>} effectConstructorArgument
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     */
                    Effect.prototype.effectConstructorArgument = $util.emptyArray;

                    /**
                     * Effect conclusionOfConditionalEffect.
                     * @member {org.jetbrains.kotlin.metadata.Expression.$Properties|null|undefined} conclusionOfConditionalEffect
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     */
                    Effect.prototype.conclusionOfConditionalEffect = null;

                    /**
                     * Effect kind.
                     * @member {org.jetbrains.kotlin.metadata.Effect.InvocationKind} kind
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     */
                    Effect.prototype.kind = 0;

                    /**
                     * Effect conditionKind.
                     * @member {org.jetbrains.kotlin.metadata.Effect.EffectConditionKind} conditionKind
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     */
                    Effect.prototype.conditionKind = 0;

                    /**
                     * Decodes an Effect message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape} Effect
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Effect.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message, value;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Effect();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.Effect.EffectType[value] !== $undefined)
                                        message.effectType = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.effectConstructorArgument && message.effectConstructorArgument.length))
                                        message.effectConstructorArgument = [];
                                    message.effectConstructorArgument.push($root.org.jetbrains.kotlin.metadata.Expression.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 2)
                                        break;
                                    message.conclusionOfConditionalEffect = $root.org.jetbrains.kotlin.metadata.Expression.decode(reader, reader.size(), $undefined, _depth + 1, message.conclusionOfConditionalEffect);
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.Effect.InvocationKind[value] !== $undefined)
                                        message.kind = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.Effect.EffectConditionKind[value] !== $undefined)
                                        message.conditionKind = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes an Effect message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape} Effect
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Effect.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates an Effect message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Effect} Effect
                     */
                    Effect.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Effect)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Effect: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Effect();
                        switch (object.effectType) {
                        case "RETURNS_CONSTANT":
                        case 0:
                            message.effectType = 0;
                            break;
                        case "CALLS":
                        case 1:
                            message.effectType = 1;
                            break;
                        case "RETURNS_NOT_NULL":
                        case 2:
                            message.effectType = 2;
                            break;
                        case "RETURNS_RESULT_OF":
                        case 3:
                            message.effectType = 3;
                            break;
                        case "RETURNS_PARAMETER":
                        case 4:
                            message.effectType = 4;
                            break;
                        default:
                        }
                        if (object.effectConstructorArgument) {
                            if (!$Array.isArray(object.effectConstructorArgument))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Effect.effectConstructorArgument: array expected");
                            message.effectConstructorArgument = $Array(object.effectConstructorArgument.length);
                            for (let i = 0; i < object.effectConstructorArgument.length; ++i) {
                                if (!$util.isObject(object.effectConstructorArgument[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Effect.effectConstructorArgument: object expected");
                                message.effectConstructorArgument[i] = $root.org.jetbrains.kotlin.metadata.Expression.fromObject(object.effectConstructorArgument[i], _depth + 1);
                            }
                        }
                        if (object.conclusionOfConditionalEffect != null) {
                            if (!$util.isObject(object.conclusionOfConditionalEffect))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Effect.conclusionOfConditionalEffect: object expected");
                            message.conclusionOfConditionalEffect = $root.org.jetbrains.kotlin.metadata.Expression.fromObject(object.conclusionOfConditionalEffect, _depth + 1);
                        }
                        switch (object.kind) {
                        case "AT_MOST_ONCE":
                        case 0:
                            message.kind = 0;
                            break;
                        case "EXACTLY_ONCE":
                        case 1:
                            message.kind = 1;
                            break;
                        case "AT_LEAST_ONCE":
                        case 2:
                            message.kind = 2;
                            break;
                        default:
                        }
                        switch (object.conditionKind) {
                        case "CONCLUSION_CONDITION":
                        case 0:
                            message.conditionKind = 0;
                            break;
                        case "RETURNS_CONDITION":
                        case 1:
                            message.conditionKind = 1;
                            break;
                        case "HOLDSIN_CONDITION":
                        case 2:
                            message.conditionKind = 2;
                            break;
                        default:
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from an Effect message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Effect} message Effect
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Effect.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults)
                            object.effectConstructorArgument = [];
                        if (options.defaults) {
                            object.effectType = options.enums === $String ? "RETURNS_CONSTANT" : 0;
                            object.conclusionOfConditionalEffect = null;
                            object.kind = options.enums === $String ? "AT_MOST_ONCE" : 0;
                            object.conditionKind = options.enums === $String ? "CONCLUSION_CONDITION" : 0;
                        }
                        if (message.effectType != null && $Object.hasOwnProperty.call(message, "effectType"))
                            object.effectType = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Effect.EffectType[message.effectType] === $undefined ? message.effectType : $root.org.jetbrains.kotlin.metadata.Effect.EffectType[message.effectType] : message.effectType;
                        if (message.effectConstructorArgument && message.effectConstructorArgument.length) {
                            object.effectConstructorArgument = $Array(message.effectConstructorArgument.length);
                            for (let j = 0; j < message.effectConstructorArgument.length; ++j)
                                object.effectConstructorArgument[j] = $root.org.jetbrains.kotlin.metadata.Expression.toObject(message.effectConstructorArgument[j], options, _depth + 1);
                        }
                        if (message.conclusionOfConditionalEffect != null && $Object.hasOwnProperty.call(message, "conclusionOfConditionalEffect"))
                            object.conclusionOfConditionalEffect = $root.org.jetbrains.kotlin.metadata.Expression.toObject(message.conclusionOfConditionalEffect, options, _depth + 1);
                        if (message.kind != null && $Object.hasOwnProperty.call(message, "kind"))
                            object.kind = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Effect.InvocationKind[message.kind] === $undefined ? message.kind : $root.org.jetbrains.kotlin.metadata.Effect.InvocationKind[message.kind] : message.kind;
                        if (message.conditionKind != null && $Object.hasOwnProperty.call(message, "conditionKind"))
                            object.conditionKind = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Effect.EffectConditionKind[message.conditionKind] === $undefined ? message.conditionKind : $root.org.jetbrains.kotlin.metadata.Effect.EffectConditionKind[message.conditionKind] : message.conditionKind;
                        return object;
                    };

                    /**
                     * Converts this Effect to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Effect.prototype.toJSON = function() {
                        return Effect.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Effect
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Effect
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Effect.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Effect";
                    };

                    /**
                     * EffectType enum.
                     * @name org.jetbrains.kotlin.metadata.Effect.EffectType
                     * @enum {number}
                     * @property {number} RETURNS_CONSTANT=0 RETURNS_CONSTANT value
                     * @property {number} CALLS=1 CALLS value
                     * @property {number} RETURNS_NOT_NULL=2 RETURNS_NOT_NULL value
                     * @property {number} RETURNS_RESULT_OF=3 RETURNS_RESULT_OF value
                     * @property {number} RETURNS_PARAMETER=4 RETURNS_PARAMETER value
                     */
                    Effect.EffectType = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "RETURNS_CONSTANT"] = 0;
                        values[valuesById[1] = "CALLS"] = 1;
                        values[valuesById[2] = "RETURNS_NOT_NULL"] = 2;
                        values[valuesById[3] = "RETURNS_RESULT_OF"] = 3;
                        values[valuesById[4] = "RETURNS_PARAMETER"] = 4;
                        return values;
                    })();

                    /**
                     * InvocationKind enum.
                     * @name org.jetbrains.kotlin.metadata.Effect.InvocationKind
                     * @enum {number}
                     * @property {number} AT_MOST_ONCE=0 AT_MOST_ONCE value
                     * @property {number} EXACTLY_ONCE=1 EXACTLY_ONCE value
                     * @property {number} AT_LEAST_ONCE=2 AT_LEAST_ONCE value
                     */
                    Effect.InvocationKind = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "AT_MOST_ONCE"] = 0;
                        values[valuesById[1] = "EXACTLY_ONCE"] = 1;
                        values[valuesById[2] = "AT_LEAST_ONCE"] = 2;
                        return values;
                    })();

                    /**
                     * EffectConditionKind enum.
                     * @name org.jetbrains.kotlin.metadata.Effect.EffectConditionKind
                     * @enum {number}
                     * @property {number} CONCLUSION_CONDITION=0 CONCLUSION_CONDITION value
                     * @property {number} RETURNS_CONDITION=1 RETURNS_CONDITION value
                     * @property {number} HOLDSIN_CONDITION=2 HOLDSIN_CONDITION value
                     */
                    Effect.EffectConditionKind = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "CONCLUSION_CONDITION"] = 0;
                        values[valuesById[1] = "RETURNS_CONDITION"] = 1;
                        values[valuesById[2] = "HOLDSIN_CONDITION"] = 2;
                        return values;
                    })();

                    return Effect;
                })();

                metadata.Expression = (function() {

                    /**
                     * Properties of an Expression.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.Expression.$Properties
                     * @property {number|null} [flags] Expression flags
                     * @property {number|null} [valueParameterReference] Expression valueParameterReference
                     * @property {org.jetbrains.kotlin.metadata.Expression.ConstantValue|null} [constantValue] Expression constantValue
                     * @property {org.jetbrains.kotlin.metadata.Type.$Properties|null} [isInstanceType] Expression isInstanceType
                     * @property {number|null} [isInstanceTypeId] Expression isInstanceTypeId
                     * @property {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>|null} [andArgument] Expression andArgument
                     * @property {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>|null} [orArgument] Expression orArgument
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of an Expression.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface IExpression
                     * @augments org.jetbrains.kotlin.metadata.Expression.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.Expression.$Properties instead.
                     */

                    /**
                     * Shape of an Expression.
                     * @typedef {org.jetbrains.kotlin.metadata.Expression.$Properties} org.jetbrains.kotlin.metadata.Expression.$Shape
                     */

                    /**
                     * Constructs a new Expression.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents an Expression.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.Expression.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const Expression = function (properties) {
                        this.andArgument = [];
                        this.orArgument = [];
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * Expression flags.
                     * @member {number} flags
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.flags = 0;

                    /**
                     * Expression valueParameterReference.
                     * @member {number} valueParameterReference
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.valueParameterReference = 0;

                    /**
                     * Expression constantValue.
                     * @member {org.jetbrains.kotlin.metadata.Expression.ConstantValue} constantValue
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.constantValue = 0;

                    /**
                     * Expression isInstanceType.
                     * @member {org.jetbrains.kotlin.metadata.Type.$Properties|null|undefined} isInstanceType
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.isInstanceType = null;

                    /**
                     * Expression isInstanceTypeId.
                     * @member {number} isInstanceTypeId
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.isInstanceTypeId = 0;

                    /**
                     * Expression andArgument.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>} andArgument
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.andArgument = $util.emptyArray;

                    /**
                     * Expression orArgument.
                     * @member {Array.<org.jetbrains.kotlin.metadata.Expression.$Properties>} orArgument
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     */
                    Expression.prototype.orArgument = $util.emptyArray;

                    /**
                     * Decodes an Expression message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape} Expression
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Expression.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message, value;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.Expression();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.flags = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.valueParameterReference = reader.int32();
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    value = reader.int32();
                                    if ($root.org.jetbrains.kotlin.metadata.Expression.ConstantValue[value] !== $undefined)
                                        message.constantValue = value;
                                    else if (!reader.discardUnknown) {
                                        $util.makeProp(message, "$unknowns", false);
                                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                                    }
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 2)
                                        break;
                                    message.isInstanceType = $root.org.jetbrains.kotlin.metadata.Type.decode(reader, reader.size(), $undefined, _depth + 1, message.isInstanceType);
                                    continue;
                                }
                            case 5: {
                                    if (wireType !== 0)
                                        break;
                                    message.isInstanceTypeId = reader.int32();
                                    continue;
                                }
                            case 6: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.andArgument && message.andArgument.length))
                                        message.andArgument = [];
                                    message.andArgument.push($root.org.jetbrains.kotlin.metadata.Expression.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            case 7: {
                                    if (wireType !== 2)
                                        break;
                                    if (!(message.orArgument && message.orArgument.length))
                                        message.orArgument = [];
                                    message.orArgument.push($root.org.jetbrains.kotlin.metadata.Expression.decode(reader, reader.size(), $undefined, _depth + 1));
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        return message;
                    };

                    /**
                     * Decodes an Expression message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape} Expression
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Expression.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates an Expression message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.Expression} Expression
                     */
                    Expression.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.Expression)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.Expression: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.Expression();
                        if (object.flags != null)
                            message.flags = object.flags | 0;
                        if (object.valueParameterReference != null)
                            message.valueParameterReference = object.valueParameterReference | 0;
                        switch (object.constantValue) {
                        case "TRUE":
                        case 0:
                            message.constantValue = 0;
                            break;
                        case "FALSE":
                        case 1:
                            message.constantValue = 1;
                            break;
                        case "NULL":
                        case 2:
                            message.constantValue = 2;
                            break;
                        default:
                        }
                        if (object.isInstanceType != null) {
                            if (!$util.isObject(object.isInstanceType))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Expression.isInstanceType: object expected");
                            message.isInstanceType = $root.org.jetbrains.kotlin.metadata.Type.fromObject(object.isInstanceType, _depth + 1);
                        }
                        if (object.isInstanceTypeId != null)
                            message.isInstanceTypeId = object.isInstanceTypeId | 0;
                        if (object.andArgument) {
                            if (!$Array.isArray(object.andArgument))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Expression.andArgument: array expected");
                            message.andArgument = $Array(object.andArgument.length);
                            for (let i = 0; i < object.andArgument.length; ++i) {
                                if (!$util.isObject(object.andArgument[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Expression.andArgument: object expected");
                                message.andArgument[i] = $root.org.jetbrains.kotlin.metadata.Expression.fromObject(object.andArgument[i], _depth + 1);
                            }
                        }
                        if (object.orArgument) {
                            if (!$Array.isArray(object.orArgument))
                                throw $TypeError(".org.jetbrains.kotlin.metadata.Expression.orArgument: array expected");
                            message.orArgument = $Array(object.orArgument.length);
                            for (let i = 0; i < object.orArgument.length; ++i) {
                                if (!$util.isObject(object.orArgument[i]))
                                    throw $TypeError(".org.jetbrains.kotlin.metadata.Expression.orArgument: object expected");
                                message.orArgument[i] = $root.org.jetbrains.kotlin.metadata.Expression.fromObject(object.orArgument[i], _depth + 1);
                            }
                        }
                        return message;
                    };

                    /**
                     * Creates a plain object from an Expression message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.Expression} message Expression
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Expression.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.arrays || options.defaults) {
                            object.andArgument = [];
                            object.orArgument = [];
                        }
                        if (options.defaults) {
                            object.flags = 0;
                            object.valueParameterReference = 0;
                            object.constantValue = options.enums === $String ? "TRUE" : 0;
                            object.isInstanceType = null;
                            object.isInstanceTypeId = 0;
                        }
                        if (message.flags != null && $Object.hasOwnProperty.call(message, "flags"))
                            object.flags = message.flags;
                        if (message.valueParameterReference != null && $Object.hasOwnProperty.call(message, "valueParameterReference"))
                            object.valueParameterReference = message.valueParameterReference;
                        if (message.constantValue != null && $Object.hasOwnProperty.call(message, "constantValue"))
                            object.constantValue = options.enums === $String ? $root.org.jetbrains.kotlin.metadata.Expression.ConstantValue[message.constantValue] === $undefined ? message.constantValue : $root.org.jetbrains.kotlin.metadata.Expression.ConstantValue[message.constantValue] : message.constantValue;
                        if (message.isInstanceType != null && $Object.hasOwnProperty.call(message, "isInstanceType"))
                            object.isInstanceType = $root.org.jetbrains.kotlin.metadata.Type.toObject(message.isInstanceType, options, _depth + 1);
                        if (message.isInstanceTypeId != null && $Object.hasOwnProperty.call(message, "isInstanceTypeId"))
                            object.isInstanceTypeId = message.isInstanceTypeId;
                        if (message.andArgument && message.andArgument.length) {
                            object.andArgument = $Array(message.andArgument.length);
                            for (let j = 0; j < message.andArgument.length; ++j)
                                object.andArgument[j] = $root.org.jetbrains.kotlin.metadata.Expression.toObject(message.andArgument[j], options, _depth + 1);
                        }
                        if (message.orArgument && message.orArgument.length) {
                            object.orArgument = $Array(message.orArgument.length);
                            for (let j = 0; j < message.orArgument.length; ++j)
                                object.orArgument[j] = $root.org.jetbrains.kotlin.metadata.Expression.toObject(message.orArgument[j], options, _depth + 1);
                        }
                        return object;
                    };

                    /**
                     * Converts this Expression to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Expression.prototype.toJSON = function() {
                        return Expression.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for Expression
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.Expression
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    Expression.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.Expression";
                    };

                    /**
                     * ConstantValue enum.
                     * @name org.jetbrains.kotlin.metadata.Expression.ConstantValue
                     * @enum {number}
                     * @property {number} TRUE=0 TRUE value
                     * @property {number} FALSE=1 FALSE value
                     * @property {number} NULL=2 NULL value
                     */
                    Expression.ConstantValue = (function() {
                        const valuesById = $Object.create(null), values = $Object.create(valuesById);
                        values[valuesById[0] = "TRUE"] = 0;
                        values[valuesById[1] = "FALSE"] = 1;
                        values[valuesById[2] = "NULL"] = 2;
                        return values;
                    })();

                    return Expression;
                })();

                metadata.CompilerPluginData = (function() {

                    /**
                     * Properties of a CompilerPluginData.
                     * @typedef {Object} org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties
                     * @property {number} pluginId CompilerPluginData pluginId
                     * @property {Uint8Array} data CompilerPluginData data
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a CompilerPluginData.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @interface ICompilerPluginData
                     * @augments org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties
                     * @deprecated Use org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties instead.
                     */

                    /**
                     * Shape of a CompilerPluginData.
                     * @typedef {org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties} org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape
                     */

                    /**
                     * Constructs a new CompilerPluginData.
                     * @memberof org.jetbrains.kotlin.metadata
                     * @classdesc Represents a CompilerPluginData.
                     * @constructor
                     * @param {org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    const CompilerPluginData = function (properties) {
                        if (properties)
                            for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * CompilerPluginData pluginId.
                     * @member {number} pluginId
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @instance
                     */
                    CompilerPluginData.prototype.pluginId = 0;

                    /**
                     * CompilerPluginData data.
                     * @member {Uint8Array} data
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @instance
                     */
                    CompilerPluginData.prototype.data = $util.newBuffer([]);

                    /**
                     * Decodes a CompilerPluginData message from the specified reader or buffer.
                     * @function decode
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape} CompilerPluginData
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    CompilerPluginData.decode = function (reader, length, _end, _depth, _target) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $Reader.recursionLimit)
                            throw $Error("max depth exceeded");
                        let end, message;
                        if (length === $undefined)
                            end = reader.len;
                        else {
                            end = reader.pos + length;
                            if (end > reader.len)
                                throw $RangeError("index out of range");
                            length = reader.len;
                            reader.len = end;
                        }
                        message = _target || new $root.org.jetbrains.kotlin.metadata.CompilerPluginData();
                        while (reader.pos < end) {
                            let start = reader.pos;
                            let tag = reader.tag();
                            if (tag === _end) {
                                _end = $undefined;
                                break;
                            }
                            let wireType = tag & 7;
                            switch (tag >>>= 3) {
                            case 1: {
                                    if (wireType !== 0)
                                        break;
                                    message.pluginId = reader.int32();
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 2)
                                        break;
                                    message.data = reader.bytes();
                                    continue;
                                }
                            }
                            reader.skipType(wireType, _depth, tag);
                            if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                        }
                        if (length !== $undefined) {
                            if (reader.pos !== end)
                                throw $RangeError("index out of range");
                            reader.len = length;
                        }
                        if (_end !== $undefined)
                            throw $Error("missing end group");
                        if (!$Object.hasOwnProperty.call(message, "pluginId"))
                            throw $util.ProtocolError("missing required 'pluginId'", { instance: message });
                        if (!$Object.hasOwnProperty.call(message, "data"))
                            throw $util.ProtocolError("missing required 'data'", { instance: message });
                        return message;
                    };

                    /**
                     * Decodes a CompilerPluginData message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape} CompilerPluginData
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    CompilerPluginData.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Creates a CompilerPluginData message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {org.jetbrains.kotlin.metadata.CompilerPluginData} CompilerPluginData
                     */
                    CompilerPluginData.fromObject = function (object, _depth) {
                        if (object instanceof $root.org.jetbrains.kotlin.metadata.CompilerPluginData)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".org.jetbrains.kotlin.metadata.CompilerPluginData: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let message = new $root.org.jetbrains.kotlin.metadata.CompilerPluginData();
                        if (object.pluginId != null)
                            message.pluginId = object.pluginId | 0;
                        if (object.data != null)
                            if (typeof object.data === "string")
                                $util.base64.decode(object.data, message.data = $util.newBuffer($util.base64.length(object.data)), 0);
                            else if (object.data.length >= 0)
                                message.data = object.data;
                        return message;
                    };

                    /**
                     * Creates a plain object from a CompilerPluginData message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @static
                     * @param {org.jetbrains.kotlin.metadata.CompilerPluginData} message CompilerPluginData
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    CompilerPluginData.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        let object = {};
                        if (options.defaults) {
                            object.pluginId = 0;
                            if (options.bytes === $String)
                                object.data = "";
                            else {
                                object.data = [];
                                if (options.bytes !== $Array)
                                    object.data = $util.newBuffer(object.data);
                            }
                        }
                        if (message.pluginId != null && $Object.hasOwnProperty.call(message, "pluginId"))
                            object.pluginId = message.pluginId;
                        if (message.data != null && $Object.hasOwnProperty.call(message, "data"))
                            object.data = options.bytes === $String ? $util.base64.encode(message.data, 0, message.data.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.data) : message.data;
                        return object;
                    };

                    /**
                     * Converts this CompilerPluginData to JSON.
                     * @function toJSON
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    CompilerPluginData.prototype.toJSON = function() {
                        return CompilerPluginData.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for CompilerPluginData
                     * @function getTypeUrl
                     * @memberof org.jetbrains.kotlin.metadata.CompilerPluginData
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    CompilerPluginData.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/org.jetbrains.kotlin.metadata.CompilerPluginData";
                    };

                    return CompilerPluginData;
                })();

                return metadata;
            })();

            return kotlin;
        })();

        return jetbrains;
    })();

    return org;
})();

export const google = $root.google = (() => {

    /**
     * Namespace google.
     * @exports google
     * @namespace
     */
    const google = {};

    google.protobuf = (function() {

        /**
         * Namespace protobuf.
         * @memberof google
         * @namespace
         */
        const protobuf = {};

        protobuf.FileDescriptorSet = (function() {

            /**
             * Properties of a FileDescriptorSet.
             * @typedef {Object} google.protobuf.FileDescriptorSet.$Properties
             * @property {Array.<google.protobuf.FileDescriptorProto.$Properties>|null} [file] FileDescriptorSet file
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a FileDescriptorSet.
             * @memberof google.protobuf
             * @interface IFileDescriptorSet
             * @augments google.protobuf.FileDescriptorSet.$Properties
             * @deprecated Use google.protobuf.FileDescriptorSet.$Properties instead.
             */

            /**
             * Shape of a FileDescriptorSet.
             * @typedef {google.protobuf.FileDescriptorSet.$Properties} google.protobuf.FileDescriptorSet.$Shape
             */

            /**
             * Constructs a new FileDescriptorSet.
             * @memberof google.protobuf
             * @classdesc Represents a FileDescriptorSet.
             * @constructor
             * @param {google.protobuf.FileDescriptorSet.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const FileDescriptorSet = function (properties) {
                this.file = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * FileDescriptorSet file.
             * @member {Array.<google.protobuf.FileDescriptorProto.$Properties>} file
             * @memberof google.protobuf.FileDescriptorSet
             * @instance
             */
            FileDescriptorSet.prototype.file = $util.emptyArray;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.FileDescriptorSet
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape} FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileDescriptorSet.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.FileDescriptorSet();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            if (!(message.file && message.file.length))
                                message.file = [];
                            message.file.push($root.google.protobuf.FileDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.FileDescriptorSet
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape} FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileDescriptorSet.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a FileDescriptorSet message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.FileDescriptorSet
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.FileDescriptorSet} FileDescriptorSet
             */
            FileDescriptorSet.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.FileDescriptorSet)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.FileDescriptorSet: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.FileDescriptorSet();
                if (object.file) {
                    if (!$Array.isArray(object.file))
                        throw $TypeError(".google.protobuf.FileDescriptorSet.file: array expected");
                    message.file = $Array(object.file.length);
                    for (let i = 0; i < object.file.length; ++i) {
                        if (!$util.isObject(object.file[i]))
                            throw $TypeError(".google.protobuf.FileDescriptorSet.file: object expected");
                        message.file[i] = $root.google.protobuf.FileDescriptorProto.fromObject(object.file[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a FileDescriptorSet message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.FileDescriptorSet
             * @static
             * @param {google.protobuf.FileDescriptorSet} message FileDescriptorSet
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            FileDescriptorSet.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.file = [];
                if (message.file && message.file.length) {
                    object.file = $Array(message.file.length);
                    for (let j = 0; j < message.file.length; ++j)
                        object.file[j] = $root.google.protobuf.FileDescriptorProto.toObject(message.file[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this FileDescriptorSet to JSON.
             * @function toJSON
             * @memberof google.protobuf.FileDescriptorSet
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            FileDescriptorSet.prototype.toJSON = function() {
                return FileDescriptorSet.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for FileDescriptorSet
             * @function getTypeUrl
             * @memberof google.protobuf.FileDescriptorSet
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            FileDescriptorSet.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.FileDescriptorSet";
            };

            return FileDescriptorSet;
        })();

        protobuf.FileDescriptorProto = (function() {

            /**
             * Properties of a FileDescriptorProto.
             * @typedef {Object} google.protobuf.FileDescriptorProto.$Properties
             * @property {string|null} [name] FileDescriptorProto name
             * @property {string|null} ["package"] FileDescriptorProto package
             * @property {Array.<string>|null} [dependency] FileDescriptorProto dependency
             * @property {Array.<number>|null} [publicDependency] FileDescriptorProto publicDependency
             * @property {Array.<number>|null} [weakDependency] FileDescriptorProto weakDependency
             * @property {Array.<google.protobuf.DescriptorProto.$Properties>|null} [messageType] FileDescriptorProto messageType
             * @property {Array.<google.protobuf.EnumDescriptorProto.$Properties>|null} [enumType] FileDescriptorProto enumType
             * @property {Array.<google.protobuf.ServiceDescriptorProto.$Properties>|null} [service] FileDescriptorProto service
             * @property {Array.<google.protobuf.FieldDescriptorProto.$Properties>|null} [extension] FileDescriptorProto extension
             * @property {google.protobuf.FileOptions.$Properties|null} [options] FileDescriptorProto options
             * @property {google.protobuf.SourceCodeInfo.$Properties|null} [sourceCodeInfo] FileDescriptorProto sourceCodeInfo
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a FileDescriptorProto.
             * @memberof google.protobuf
             * @interface IFileDescriptorProto
             * @augments google.protobuf.FileDescriptorProto.$Properties
             * @deprecated Use google.protobuf.FileDescriptorProto.$Properties instead.
             */

            /**
             * Shape of a FileDescriptorProto.
             * @typedef {google.protobuf.FileDescriptorProto.$Properties} google.protobuf.FileDescriptorProto.$Shape
             */

            /**
             * Constructs a new FileDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents a FileDescriptorProto.
             * @constructor
             * @param {google.protobuf.FileDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const FileDescriptorProto = function (properties) {
                this.dependency = [];
                this.publicDependency = [];
                this.weakDependency = [];
                this.messageType = [];
                this.enumType = [];
                this.service = [];
                this.extension = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * FileDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.name = "";

            /**
             * FileDescriptorProto package.
             * @member {string} package
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype["package"] = "";

            /**
             * FileDescriptorProto dependency.
             * @member {Array.<string>} dependency
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.dependency = $util.emptyArray;

            /**
             * FileDescriptorProto publicDependency.
             * @member {Array.<number>} publicDependency
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.publicDependency = $util.emptyArray;

            /**
             * FileDescriptorProto weakDependency.
             * @member {Array.<number>} weakDependency
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.weakDependency = $util.emptyArray;

            /**
             * FileDescriptorProto messageType.
             * @member {Array.<google.protobuf.DescriptorProto.$Properties>} messageType
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.messageType = $util.emptyArray;

            /**
             * FileDescriptorProto enumType.
             * @member {Array.<google.protobuf.EnumDescriptorProto.$Properties>} enumType
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.enumType = $util.emptyArray;

            /**
             * FileDescriptorProto service.
             * @member {Array.<google.protobuf.ServiceDescriptorProto.$Properties>} service
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.service = $util.emptyArray;

            /**
             * FileDescriptorProto extension.
             * @member {Array.<google.protobuf.FieldDescriptorProto.$Properties>} extension
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.extension = $util.emptyArray;

            /**
             * FileDescriptorProto options.
             * @member {google.protobuf.FileOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.options = null;

            /**
             * FileDescriptorProto sourceCodeInfo.
             * @member {google.protobuf.SourceCodeInfo.$Properties|null|undefined} sourceCodeInfo
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             */
            FileDescriptorProto.prototype.sourceCodeInfo = null;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.FileDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape} FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.FileDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            message["package"] = reader.string();
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            if (!(message.dependency && message.dependency.length))
                                message.dependency = [];
                            message.dependency.push(reader.string());
                            continue;
                        }
                    case 10: {
                            if (wireType === 2) {
                                if (!(message.publicDependency && message.publicDependency.length))
                                    message.publicDependency = [];
                                reader.int32s(message.publicDependency);
                                continue;
                            }
                            if (wireType !== 0)
                                break;
                            if (!(message.publicDependency && message.publicDependency.length))
                                message.publicDependency = [];
                            message.publicDependency.push(reader.int32());
                            continue;
                        }
                    case 11: {
                            if (wireType === 2) {
                                if (!(message.weakDependency && message.weakDependency.length))
                                    message.weakDependency = [];
                                reader.int32s(message.weakDependency);
                                continue;
                            }
                            if (wireType !== 0)
                                break;
                            if (!(message.weakDependency && message.weakDependency.length))
                                message.weakDependency = [];
                            message.weakDependency.push(reader.int32());
                            continue;
                        }
                    case 4: {
                            if (wireType !== 2)
                                break;
                            if (!(message.messageType && message.messageType.length))
                                message.messageType = [];
                            message.messageType.push($root.google.protobuf.DescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 5: {
                            if (wireType !== 2)
                                break;
                            if (!(message.enumType && message.enumType.length))
                                message.enumType = [];
                            message.enumType.push($root.google.protobuf.EnumDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 6: {
                            if (wireType !== 2)
                                break;
                            if (!(message.service && message.service.length))
                                message.service = [];
                            message.service.push($root.google.protobuf.ServiceDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 7: {
                            if (wireType !== 2)
                                break;
                            if (!(message.extension && message.extension.length))
                                message.extension = [];
                            message.extension.push($root.google.protobuf.FieldDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 8: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.FileOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    case 9: {
                            if (wireType !== 2)
                                break;
                            message.sourceCodeInfo = $root.google.protobuf.SourceCodeInfo.decode(reader, reader.size(), $undefined, _depth + 1, message.sourceCodeInfo);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.FileDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape} FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a FileDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.FileDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.FileDescriptorProto} FileDescriptorProto
             */
            FileDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.FileDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.FileDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.FileDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object["package"] != null)
                    message["package"] = $String(object["package"]);
                if (object.dependency) {
                    if (!$Array.isArray(object.dependency))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.dependency: array expected");
                    message.dependency = $Array(object.dependency.length);
                    for (let i = 0; i < object.dependency.length; ++i)
                        message.dependency[i] = $String(object.dependency[i]);
                }
                if (object.publicDependency) {
                    if (!$Array.isArray(object.publicDependency))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.publicDependency: array expected");
                    message.publicDependency = $Array(object.publicDependency.length);
                    for (let i = 0; i < object.publicDependency.length; ++i)
                        message.publicDependency[i] = object.publicDependency[i] | 0;
                }
                if (object.weakDependency) {
                    if (!$Array.isArray(object.weakDependency))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.weakDependency: array expected");
                    message.weakDependency = $Array(object.weakDependency.length);
                    for (let i = 0; i < object.weakDependency.length; ++i)
                        message.weakDependency[i] = object.weakDependency[i] | 0;
                }
                if (object.messageType) {
                    if (!$Array.isArray(object.messageType))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.messageType: array expected");
                    message.messageType = $Array(object.messageType.length);
                    for (let i = 0; i < object.messageType.length; ++i) {
                        if (!$util.isObject(object.messageType[i]))
                            throw $TypeError(".google.protobuf.FileDescriptorProto.messageType: object expected");
                        message.messageType[i] = $root.google.protobuf.DescriptorProto.fromObject(object.messageType[i], _depth + 1);
                    }
                }
                if (object.enumType) {
                    if (!$Array.isArray(object.enumType))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.enumType: array expected");
                    message.enumType = $Array(object.enumType.length);
                    for (let i = 0; i < object.enumType.length; ++i) {
                        if (!$util.isObject(object.enumType[i]))
                            throw $TypeError(".google.protobuf.FileDescriptorProto.enumType: object expected");
                        message.enumType[i] = $root.google.protobuf.EnumDescriptorProto.fromObject(object.enumType[i], _depth + 1);
                    }
                }
                if (object.service) {
                    if (!$Array.isArray(object.service))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.service: array expected");
                    message.service = $Array(object.service.length);
                    for (let i = 0; i < object.service.length; ++i) {
                        if (!$util.isObject(object.service[i]))
                            throw $TypeError(".google.protobuf.FileDescriptorProto.service: object expected");
                        message.service[i] = $root.google.protobuf.ServiceDescriptorProto.fromObject(object.service[i], _depth + 1);
                    }
                }
                if (object.extension) {
                    if (!$Array.isArray(object.extension))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.extension: array expected");
                    message.extension = $Array(object.extension.length);
                    for (let i = 0; i < object.extension.length; ++i) {
                        if (!$util.isObject(object.extension[i]))
                            throw $TypeError(".google.protobuf.FileDescriptorProto.extension: object expected");
                        message.extension[i] = $root.google.protobuf.FieldDescriptorProto.fromObject(object.extension[i], _depth + 1);
                    }
                }
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.FileOptions.fromObject(object.options, _depth + 1);
                }
                if (object.sourceCodeInfo != null) {
                    if (!$util.isObject(object.sourceCodeInfo))
                        throw $TypeError(".google.protobuf.FileDescriptorProto.sourceCodeInfo: object expected");
                    message.sourceCodeInfo = $root.google.protobuf.SourceCodeInfo.fromObject(object.sourceCodeInfo, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a FileDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.FileDescriptorProto
             * @static
             * @param {google.protobuf.FileDescriptorProto} message FileDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            FileDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults) {
                    object.dependency = [];
                    object.messageType = [];
                    object.enumType = [];
                    object.service = [];
                    object.extension = [];
                    object.publicDependency = [];
                    object.weakDependency = [];
                }
                if (options.defaults) {
                    object.name = "";
                    object["package"] = "";
                    object.options = null;
                    object.sourceCodeInfo = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message["package"] != null && $Object.hasOwnProperty.call(message, "package"))
                    object["package"] = message["package"];
                if (message.dependency && message.dependency.length) {
                    object.dependency = $Array(message.dependency.length);
                    for (let j = 0; j < message.dependency.length; ++j)
                        object.dependency[j] = message.dependency[j];
                }
                if (message.messageType && message.messageType.length) {
                    object.messageType = $Array(message.messageType.length);
                    for (let j = 0; j < message.messageType.length; ++j)
                        object.messageType[j] = $root.google.protobuf.DescriptorProto.toObject(message.messageType[j], options, _depth + 1);
                }
                if (message.enumType && message.enumType.length) {
                    object.enumType = $Array(message.enumType.length);
                    for (let j = 0; j < message.enumType.length; ++j)
                        object.enumType[j] = $root.google.protobuf.EnumDescriptorProto.toObject(message.enumType[j], options, _depth + 1);
                }
                if (message.service && message.service.length) {
                    object.service = $Array(message.service.length);
                    for (let j = 0; j < message.service.length; ++j)
                        object.service[j] = $root.google.protobuf.ServiceDescriptorProto.toObject(message.service[j], options, _depth + 1);
                }
                if (message.extension && message.extension.length) {
                    object.extension = $Array(message.extension.length);
                    for (let j = 0; j < message.extension.length; ++j)
                        object.extension[j] = $root.google.protobuf.FieldDescriptorProto.toObject(message.extension[j], options, _depth + 1);
                }
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.FileOptions.toObject(message.options, options, _depth + 1);
                if (message.sourceCodeInfo != null && $Object.hasOwnProperty.call(message, "sourceCodeInfo"))
                    object.sourceCodeInfo = $root.google.protobuf.SourceCodeInfo.toObject(message.sourceCodeInfo, options, _depth + 1);
                if (message.publicDependency && message.publicDependency.length) {
                    object.publicDependency = $Array(message.publicDependency.length);
                    for (let j = 0; j < message.publicDependency.length; ++j)
                        object.publicDependency[j] = message.publicDependency[j];
                }
                if (message.weakDependency && message.weakDependency.length) {
                    object.weakDependency = $Array(message.weakDependency.length);
                    for (let j = 0; j < message.weakDependency.length; ++j)
                        object.weakDependency[j] = message.weakDependency[j];
                }
                return object;
            };

            /**
             * Converts this FileDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.FileDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            FileDescriptorProto.prototype.toJSON = function() {
                return FileDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for FileDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.FileDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            FileDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.FileDescriptorProto";
            };

            return FileDescriptorProto;
        })();

        protobuf.DescriptorProto = (function() {

            /**
             * Properties of a DescriptorProto.
             * @typedef {Object} google.protobuf.DescriptorProto.$Properties
             * @property {string|null} [name] DescriptorProto name
             * @property {Array.<google.protobuf.FieldDescriptorProto.$Properties>|null} [field] DescriptorProto field
             * @property {Array.<google.protobuf.FieldDescriptorProto.$Properties>|null} [extension] DescriptorProto extension
             * @property {Array.<google.protobuf.DescriptorProto.$Properties>|null} [nestedType] DescriptorProto nestedType
             * @property {Array.<google.protobuf.EnumDescriptorProto.$Properties>|null} [enumType] DescriptorProto enumType
             * @property {Array.<google.protobuf.DescriptorProto.ExtensionRange.$Properties>|null} [extensionRange] DescriptorProto extensionRange
             * @property {google.protobuf.MessageOptions.$Properties|null} [options] DescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a DescriptorProto.
             * @memberof google.protobuf
             * @interface IDescriptorProto
             * @augments google.protobuf.DescriptorProto.$Properties
             * @deprecated Use google.protobuf.DescriptorProto.$Properties instead.
             */

            /**
             * Shape of a DescriptorProto.
             * @typedef {google.protobuf.DescriptorProto.$Properties} google.protobuf.DescriptorProto.$Shape
             */

            /**
             * Constructs a new DescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents a DescriptorProto.
             * @constructor
             * @param {google.protobuf.DescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const DescriptorProto = function (properties) {
                this.field = [];
                this.extension = [];
                this.nestedType = [];
                this.enumType = [];
                this.extensionRange = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * DescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.name = "";

            /**
             * DescriptorProto field.
             * @member {Array.<google.protobuf.FieldDescriptorProto.$Properties>} field
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.field = $util.emptyArray;

            /**
             * DescriptorProto extension.
             * @member {Array.<google.protobuf.FieldDescriptorProto.$Properties>} extension
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.extension = $util.emptyArray;

            /**
             * DescriptorProto nestedType.
             * @member {Array.<google.protobuf.DescriptorProto.$Properties>} nestedType
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.nestedType = $util.emptyArray;

            /**
             * DescriptorProto enumType.
             * @member {Array.<google.protobuf.EnumDescriptorProto.$Properties>} enumType
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.enumType = $util.emptyArray;

            /**
             * DescriptorProto extensionRange.
             * @member {Array.<google.protobuf.DescriptorProto.ExtensionRange.$Properties>} extensionRange
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.extensionRange = $util.emptyArray;

            /**
             * DescriptorProto options.
             * @member {google.protobuf.MessageOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.DescriptorProto
             * @instance
             */
            DescriptorProto.prototype.options = null;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.DescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape} DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.DescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            if (!(message.field && message.field.length))
                                message.field = [];
                            message.field.push($root.google.protobuf.FieldDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 6: {
                            if (wireType !== 2)
                                break;
                            if (!(message.extension && message.extension.length))
                                message.extension = [];
                            message.extension.push($root.google.protobuf.FieldDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            if (!(message.nestedType && message.nestedType.length))
                                message.nestedType = [];
                            message.nestedType.push($root.google.protobuf.DescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 4: {
                            if (wireType !== 2)
                                break;
                            if (!(message.enumType && message.enumType.length))
                                message.enumType = [];
                            message.enumType.push($root.google.protobuf.EnumDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 5: {
                            if (wireType !== 2)
                                break;
                            if (!(message.extensionRange && message.extensionRange.length))
                                message.extensionRange = [];
                            message.extensionRange.push($root.google.protobuf.DescriptorProto.ExtensionRange.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 7: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.MessageOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.DescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape} DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a DescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.DescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.DescriptorProto} DescriptorProto
             */
            DescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.DescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.DescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.DescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.field) {
                    if (!$Array.isArray(object.field))
                        throw $TypeError(".google.protobuf.DescriptorProto.field: array expected");
                    message.field = $Array(object.field.length);
                    for (let i = 0; i < object.field.length; ++i) {
                        if (!$util.isObject(object.field[i]))
                            throw $TypeError(".google.protobuf.DescriptorProto.field: object expected");
                        message.field[i] = $root.google.protobuf.FieldDescriptorProto.fromObject(object.field[i], _depth + 1);
                    }
                }
                if (object.extension) {
                    if (!$Array.isArray(object.extension))
                        throw $TypeError(".google.protobuf.DescriptorProto.extension: array expected");
                    message.extension = $Array(object.extension.length);
                    for (let i = 0; i < object.extension.length; ++i) {
                        if (!$util.isObject(object.extension[i]))
                            throw $TypeError(".google.protobuf.DescriptorProto.extension: object expected");
                        message.extension[i] = $root.google.protobuf.FieldDescriptorProto.fromObject(object.extension[i], _depth + 1);
                    }
                }
                if (object.nestedType) {
                    if (!$Array.isArray(object.nestedType))
                        throw $TypeError(".google.protobuf.DescriptorProto.nestedType: array expected");
                    message.nestedType = $Array(object.nestedType.length);
                    for (let i = 0; i < object.nestedType.length; ++i) {
                        if (!$util.isObject(object.nestedType[i]))
                            throw $TypeError(".google.protobuf.DescriptorProto.nestedType: object expected");
                        message.nestedType[i] = $root.google.protobuf.DescriptorProto.fromObject(object.nestedType[i], _depth + 1);
                    }
                }
                if (object.enumType) {
                    if (!$Array.isArray(object.enumType))
                        throw $TypeError(".google.protobuf.DescriptorProto.enumType: array expected");
                    message.enumType = $Array(object.enumType.length);
                    for (let i = 0; i < object.enumType.length; ++i) {
                        if (!$util.isObject(object.enumType[i]))
                            throw $TypeError(".google.protobuf.DescriptorProto.enumType: object expected");
                        message.enumType[i] = $root.google.protobuf.EnumDescriptorProto.fromObject(object.enumType[i], _depth + 1);
                    }
                }
                if (object.extensionRange) {
                    if (!$Array.isArray(object.extensionRange))
                        throw $TypeError(".google.protobuf.DescriptorProto.extensionRange: array expected");
                    message.extensionRange = $Array(object.extensionRange.length);
                    for (let i = 0; i < object.extensionRange.length; ++i) {
                        if (!$util.isObject(object.extensionRange[i]))
                            throw $TypeError(".google.protobuf.DescriptorProto.extensionRange: object expected");
                        message.extensionRange[i] = $root.google.protobuf.DescriptorProto.ExtensionRange.fromObject(object.extensionRange[i], _depth + 1);
                    }
                }
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.DescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.MessageOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a DescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.DescriptorProto
             * @static
             * @param {google.protobuf.DescriptorProto} message DescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            DescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults) {
                    object.field = [];
                    object.nestedType = [];
                    object.enumType = [];
                    object.extensionRange = [];
                    object.extension = [];
                }
                if (options.defaults) {
                    object.name = "";
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.field && message.field.length) {
                    object.field = $Array(message.field.length);
                    for (let j = 0; j < message.field.length; ++j)
                        object.field[j] = $root.google.protobuf.FieldDescriptorProto.toObject(message.field[j], options, _depth + 1);
                }
                if (message.nestedType && message.nestedType.length) {
                    object.nestedType = $Array(message.nestedType.length);
                    for (let j = 0; j < message.nestedType.length; ++j)
                        object.nestedType[j] = $root.google.protobuf.DescriptorProto.toObject(message.nestedType[j], options, _depth + 1);
                }
                if (message.enumType && message.enumType.length) {
                    object.enumType = $Array(message.enumType.length);
                    for (let j = 0; j < message.enumType.length; ++j)
                        object.enumType[j] = $root.google.protobuf.EnumDescriptorProto.toObject(message.enumType[j], options, _depth + 1);
                }
                if (message.extensionRange && message.extensionRange.length) {
                    object.extensionRange = $Array(message.extensionRange.length);
                    for (let j = 0; j < message.extensionRange.length; ++j)
                        object.extensionRange[j] = $root.google.protobuf.DescriptorProto.ExtensionRange.toObject(message.extensionRange[j], options, _depth + 1);
                }
                if (message.extension && message.extension.length) {
                    object.extension = $Array(message.extension.length);
                    for (let j = 0; j < message.extension.length; ++j)
                        object.extension[j] = $root.google.protobuf.FieldDescriptorProto.toObject(message.extension[j], options, _depth + 1);
                }
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.MessageOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this DescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.DescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            DescriptorProto.prototype.toJSON = function() {
                return DescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for DescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.DescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            DescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.DescriptorProto";
            };

            DescriptorProto.ExtensionRange = (function() {

                /**
                 * Properties of an ExtensionRange.
                 * @typedef {Object} google.protobuf.DescriptorProto.ExtensionRange.$Properties
                 * @property {number|null} [start] ExtensionRange start
                 * @property {number|null} [end] ExtensionRange end
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of an ExtensionRange.
                 * @memberof google.protobuf.DescriptorProto
                 * @interface IExtensionRange
                 * @augments google.protobuf.DescriptorProto.ExtensionRange.$Properties
                 * @deprecated Use google.protobuf.DescriptorProto.ExtensionRange.$Properties instead.
                 */

                /**
                 * Shape of an ExtensionRange.
                 * @typedef {google.protobuf.DescriptorProto.ExtensionRange.$Properties} google.protobuf.DescriptorProto.ExtensionRange.$Shape
                 */

                /**
                 * Constructs a new ExtensionRange.
                 * @memberof google.protobuf.DescriptorProto
                 * @classdesc Represents an ExtensionRange.
                 * @constructor
                 * @param {google.protobuf.DescriptorProto.ExtensionRange.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                const ExtensionRange = function (properties) {
                    if (properties)
                        for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * ExtensionRange start.
                 * @member {number} start
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @instance
                 */
                ExtensionRange.prototype.start = 0;

                /**
                 * ExtensionRange end.
                 * @member {number} end
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @instance
                 */
                ExtensionRange.prototype.end = 0;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer.
                 * @function decode
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape} ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ExtensionRange.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    let end, message;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.google.protobuf.DescriptorProto.ExtensionRange();
                    while (reader.pos < end) {
                        let start = reader.pos;
                        let tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        let wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 0)
                                    break;
                                message.start = reader.int32();
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                message.end = reader.int32();
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape} ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ExtensionRange.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Creates an ExtensionRange message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {google.protobuf.DescriptorProto.ExtensionRange} ExtensionRange
                 */
                ExtensionRange.fromObject = function (object, _depth) {
                    if (object instanceof $root.google.protobuf.DescriptorProto.ExtensionRange)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".google.protobuf.DescriptorProto.ExtensionRange: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let message = new $root.google.protobuf.DescriptorProto.ExtensionRange();
                    if (object.start != null)
                        message.start = object.start | 0;
                    if (object.end != null)
                        message.end = object.end | 0;
                    return message;
                };

                /**
                 * Creates a plain object from an ExtensionRange message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @static
                 * @param {google.protobuf.DescriptorProto.ExtensionRange} message ExtensionRange
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ExtensionRange.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let object = {};
                    if (options.defaults) {
                        object.start = 0;
                        object.end = 0;
                    }
                    if (message.start != null && $Object.hasOwnProperty.call(message, "start"))
                        object.start = message.start;
                    if (message.end != null && $Object.hasOwnProperty.call(message, "end"))
                        object.end = message.end;
                    return object;
                };

                /**
                 * Converts this ExtensionRange to JSON.
                 * @function toJSON
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ExtensionRange.prototype.toJSON = function() {
                    return ExtensionRange.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for ExtensionRange
                 * @function getTypeUrl
                 * @memberof google.protobuf.DescriptorProto.ExtensionRange
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                ExtensionRange.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/google.protobuf.DescriptorProto.ExtensionRange";
                };

                return ExtensionRange;
            })();

            return DescriptorProto;
        })();

        protobuf.FieldDescriptorProto = (function() {

            /**
             * Properties of a FieldDescriptorProto.
             * @typedef {Object} google.protobuf.FieldDescriptorProto.$Properties
             * @property {string|null} [name] FieldDescriptorProto name
             * @property {number|null} [number] FieldDescriptorProto number
             * @property {google.protobuf.FieldDescriptorProto.Label|null} [label] FieldDescriptorProto label
             * @property {google.protobuf.FieldDescriptorProto.Type|null} [type] FieldDescriptorProto type
             * @property {string|null} [typeName] FieldDescriptorProto typeName
             * @property {string|null} [extendee] FieldDescriptorProto extendee
             * @property {string|null} [defaultValue] FieldDescriptorProto defaultValue
             * @property {google.protobuf.FieldOptions.$Properties|null} [options] FieldDescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a FieldDescriptorProto.
             * @memberof google.protobuf
             * @interface IFieldDescriptorProto
             * @augments google.protobuf.FieldDescriptorProto.$Properties
             * @deprecated Use google.protobuf.FieldDescriptorProto.$Properties instead.
             */

            /**
             * Shape of a FieldDescriptorProto.
             * @typedef {google.protobuf.FieldDescriptorProto.$Properties} google.protobuf.FieldDescriptorProto.$Shape
             */

            /**
             * Constructs a new FieldDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents a FieldDescriptorProto.
             * @constructor
             * @param {google.protobuf.FieldDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const FieldDescriptorProto = function (properties) {
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * FieldDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.name = "";

            /**
             * FieldDescriptorProto number.
             * @member {number} number
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.number = 0;

            /**
             * FieldDescriptorProto label.
             * @member {google.protobuf.FieldDescriptorProto.Label} label
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.label = 1;

            /**
             * FieldDescriptorProto type.
             * @member {google.protobuf.FieldDescriptorProto.Type} type
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.type = 1;

            /**
             * FieldDescriptorProto typeName.
             * @member {string} typeName
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.typeName = "";

            /**
             * FieldDescriptorProto extendee.
             * @member {string} extendee
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.extendee = "";

            /**
             * FieldDescriptorProto defaultValue.
             * @member {string} defaultValue
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.defaultValue = "";

            /**
             * FieldDescriptorProto options.
             * @member {google.protobuf.FieldOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             */
            FieldDescriptorProto.prototype.options = null;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.FieldDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape} FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FieldDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message, value;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.FieldDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 3: {
                            if (wireType !== 0)
                                break;
                            message.number = reader.int32();
                            continue;
                        }
                    case 4: {
                            if (wireType !== 0)
                                break;
                            value = reader.int32();
                            if ($root.google.protobuf.FieldDescriptorProto.Label[value] !== $undefined)
                                message.label = value;
                            else if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                            continue;
                        }
                    case 5: {
                            if (wireType !== 0)
                                break;
                            value = reader.int32();
                            if ($root.google.protobuf.FieldDescriptorProto.Type[value] !== $undefined)
                                message.type = value;
                            else if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                            continue;
                        }
                    case 6: {
                            if (wireType !== 2)
                                break;
                            message.typeName = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            message.extendee = reader.string();
                            continue;
                        }
                    case 7: {
                            if (wireType !== 2)
                                break;
                            message.defaultValue = reader.string();
                            continue;
                        }
                    case 8: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.FieldOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.FieldDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape} FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FieldDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a FieldDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.FieldDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.FieldDescriptorProto} FieldDescriptorProto
             */
            FieldDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.FieldDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.FieldDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.FieldDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.number != null)
                    message.number = object.number | 0;
                switch (object.label) {
                case "LABEL_OPTIONAL":
                case 1:
                    message.label = 1;
                    break;
                case "LABEL_REQUIRED":
                case 2:
                    message.label = 2;
                    break;
                case "LABEL_REPEATED":
                case 3:
                    message.label = 3;
                    break;
                default:
                }
                switch (object.type) {
                case "TYPE_DOUBLE":
                case 1:
                    message.type = 1;
                    break;
                case "TYPE_FLOAT":
                case 2:
                    message.type = 2;
                    break;
                case "TYPE_INT64":
                case 3:
                    message.type = 3;
                    break;
                case "TYPE_UINT64":
                case 4:
                    message.type = 4;
                    break;
                case "TYPE_INT32":
                case 5:
                    message.type = 5;
                    break;
                case "TYPE_FIXED64":
                case 6:
                    message.type = 6;
                    break;
                case "TYPE_FIXED32":
                case 7:
                    message.type = 7;
                    break;
                case "TYPE_BOOL":
                case 8:
                    message.type = 8;
                    break;
                case "TYPE_STRING":
                case 9:
                    message.type = 9;
                    break;
                case "TYPE_GROUP":
                case 10:
                    message.type = 10;
                    break;
                case "TYPE_MESSAGE":
                case 11:
                    message.type = 11;
                    break;
                case "TYPE_BYTES":
                case 12:
                    message.type = 12;
                    break;
                case "TYPE_UINT32":
                case 13:
                    message.type = 13;
                    break;
                case "TYPE_ENUM":
                case 14:
                    message.type = 14;
                    break;
                case "TYPE_SFIXED32":
                case 15:
                    message.type = 15;
                    break;
                case "TYPE_SFIXED64":
                case 16:
                    message.type = 16;
                    break;
                case "TYPE_SINT32":
                case 17:
                    message.type = 17;
                    break;
                case "TYPE_SINT64":
                case 18:
                    message.type = 18;
                    break;
                default:
                }
                if (object.typeName != null)
                    message.typeName = $String(object.typeName);
                if (object.extendee != null)
                    message.extendee = $String(object.extendee);
                if (object.defaultValue != null)
                    message.defaultValue = $String(object.defaultValue);
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.FieldDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.FieldOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a FieldDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.FieldDescriptorProto
             * @static
             * @param {google.protobuf.FieldDescriptorProto} message FieldDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            FieldDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.name = "";
                    object.extendee = "";
                    object.number = 0;
                    object.label = options.enums === $String ? "LABEL_OPTIONAL" : 1;
                    object.type = options.enums === $String ? "TYPE_DOUBLE" : 1;
                    object.typeName = "";
                    object.defaultValue = "";
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.extendee != null && $Object.hasOwnProperty.call(message, "extendee"))
                    object.extendee = message.extendee;
                if (message.number != null && $Object.hasOwnProperty.call(message, "number"))
                    object.number = message.number;
                if (message.label != null && $Object.hasOwnProperty.call(message, "label"))
                    object.label = options.enums === $String ? $root.google.protobuf.FieldDescriptorProto.Label[message.label] === $undefined ? message.label : $root.google.protobuf.FieldDescriptorProto.Label[message.label] : message.label;
                if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                    object.type = options.enums === $String ? $root.google.protobuf.FieldDescriptorProto.Type[message.type] === $undefined ? message.type : $root.google.protobuf.FieldDescriptorProto.Type[message.type] : message.type;
                if (message.typeName != null && $Object.hasOwnProperty.call(message, "typeName"))
                    object.typeName = message.typeName;
                if (message.defaultValue != null && $Object.hasOwnProperty.call(message, "defaultValue"))
                    object.defaultValue = message.defaultValue;
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.FieldOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this FieldDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.FieldDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            FieldDescriptorProto.prototype.toJSON = function() {
                return FieldDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for FieldDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.FieldDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            FieldDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.FieldDescriptorProto";
            };

            /**
             * Type enum.
             * @name google.protobuf.FieldDescriptorProto.Type
             * @enum {number}
             * @property {number} TYPE_DOUBLE=1 TYPE_DOUBLE value
             * @property {number} TYPE_FLOAT=2 TYPE_FLOAT value
             * @property {number} TYPE_INT64=3 TYPE_INT64 value
             * @property {number} TYPE_UINT64=4 TYPE_UINT64 value
             * @property {number} TYPE_INT32=5 TYPE_INT32 value
             * @property {number} TYPE_FIXED64=6 TYPE_FIXED64 value
             * @property {number} TYPE_FIXED32=7 TYPE_FIXED32 value
             * @property {number} TYPE_BOOL=8 TYPE_BOOL value
             * @property {number} TYPE_STRING=9 TYPE_STRING value
             * @property {number} TYPE_GROUP=10 TYPE_GROUP value
             * @property {number} TYPE_MESSAGE=11 TYPE_MESSAGE value
             * @property {number} TYPE_BYTES=12 TYPE_BYTES value
             * @property {number} TYPE_UINT32=13 TYPE_UINT32 value
             * @property {number} TYPE_ENUM=14 TYPE_ENUM value
             * @property {number} TYPE_SFIXED32=15 TYPE_SFIXED32 value
             * @property {number} TYPE_SFIXED64=16 TYPE_SFIXED64 value
             * @property {number} TYPE_SINT32=17 TYPE_SINT32 value
             * @property {number} TYPE_SINT64=18 TYPE_SINT64 value
             */
            FieldDescriptorProto.Type = (function() {
                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[1] = "TYPE_DOUBLE"] = 1;
                values[valuesById[2] = "TYPE_FLOAT"] = 2;
                values[valuesById[3] = "TYPE_INT64"] = 3;
                values[valuesById[4] = "TYPE_UINT64"] = 4;
                values[valuesById[5] = "TYPE_INT32"] = 5;
                values[valuesById[6] = "TYPE_FIXED64"] = 6;
                values[valuesById[7] = "TYPE_FIXED32"] = 7;
                values[valuesById[8] = "TYPE_BOOL"] = 8;
                values[valuesById[9] = "TYPE_STRING"] = 9;
                values[valuesById[10] = "TYPE_GROUP"] = 10;
                values[valuesById[11] = "TYPE_MESSAGE"] = 11;
                values[valuesById[12] = "TYPE_BYTES"] = 12;
                values[valuesById[13] = "TYPE_UINT32"] = 13;
                values[valuesById[14] = "TYPE_ENUM"] = 14;
                values[valuesById[15] = "TYPE_SFIXED32"] = 15;
                values[valuesById[16] = "TYPE_SFIXED64"] = 16;
                values[valuesById[17] = "TYPE_SINT32"] = 17;
                values[valuesById[18] = "TYPE_SINT64"] = 18;
                return values;
            })();

            /**
             * Label enum.
             * @name google.protobuf.FieldDescriptorProto.Label
             * @enum {number}
             * @property {number} LABEL_OPTIONAL=1 LABEL_OPTIONAL value
             * @property {number} LABEL_REQUIRED=2 LABEL_REQUIRED value
             * @property {number} LABEL_REPEATED=3 LABEL_REPEATED value
             */
            FieldDescriptorProto.Label = (function() {
                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[1] = "LABEL_OPTIONAL"] = 1;
                values[valuesById[2] = "LABEL_REQUIRED"] = 2;
                values[valuesById[3] = "LABEL_REPEATED"] = 3;
                return values;
            })();

            return FieldDescriptorProto;
        })();

        protobuf.EnumDescriptorProto = (function() {

            /**
             * Properties of an EnumDescriptorProto.
             * @typedef {Object} google.protobuf.EnumDescriptorProto.$Properties
             * @property {string|null} [name] EnumDescriptorProto name
             * @property {Array.<google.protobuf.EnumValueDescriptorProto.$Properties>|null} [value] EnumDescriptorProto value
             * @property {google.protobuf.EnumOptions.$Properties|null} [options] EnumDescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an EnumDescriptorProto.
             * @memberof google.protobuf
             * @interface IEnumDescriptorProto
             * @augments google.protobuf.EnumDescriptorProto.$Properties
             * @deprecated Use google.protobuf.EnumDescriptorProto.$Properties instead.
             */

            /**
             * Shape of an EnumDescriptorProto.
             * @typedef {google.protobuf.EnumDescriptorProto.$Properties} google.protobuf.EnumDescriptorProto.$Shape
             */

            /**
             * Constructs a new EnumDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents an EnumDescriptorProto.
             * @constructor
             * @param {google.protobuf.EnumDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const EnumDescriptorProto = function (properties) {
                this.value = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * EnumDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.EnumDescriptorProto
             * @instance
             */
            EnumDescriptorProto.prototype.name = "";

            /**
             * EnumDescriptorProto value.
             * @member {Array.<google.protobuf.EnumValueDescriptorProto.$Properties>} value
             * @memberof google.protobuf.EnumDescriptorProto
             * @instance
             */
            EnumDescriptorProto.prototype.value = $util.emptyArray;

            /**
             * EnumDescriptorProto options.
             * @member {google.protobuf.EnumOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.EnumDescriptorProto
             * @instance
             */
            EnumDescriptorProto.prototype.options = null;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.EnumDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape} EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.EnumDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            if (!(message.value && message.value.length))
                                message.value = [];
                            message.value.push($root.google.protobuf.EnumValueDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.EnumOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.EnumDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape} EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates an EnumDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.EnumDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.EnumDescriptorProto} EnumDescriptorProto
             */
            EnumDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.EnumDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.EnumDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.EnumDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.value) {
                    if (!$Array.isArray(object.value))
                        throw $TypeError(".google.protobuf.EnumDescriptorProto.value: array expected");
                    message.value = $Array(object.value.length);
                    for (let i = 0; i < object.value.length; ++i) {
                        if (!$util.isObject(object.value[i]))
                            throw $TypeError(".google.protobuf.EnumDescriptorProto.value: object expected");
                        message.value[i] = $root.google.protobuf.EnumValueDescriptorProto.fromObject(object.value[i], _depth + 1);
                    }
                }
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.EnumDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.EnumOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from an EnumDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.EnumDescriptorProto
             * @static
             * @param {google.protobuf.EnumDescriptorProto} message EnumDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EnumDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.value = [];
                if (options.defaults) {
                    object.name = "";
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.value && message.value.length) {
                    object.value = $Array(message.value.length);
                    for (let j = 0; j < message.value.length; ++j)
                        object.value[j] = $root.google.protobuf.EnumValueDescriptorProto.toObject(message.value[j], options, _depth + 1);
                }
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.EnumOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this EnumDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.EnumDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EnumDescriptorProto.prototype.toJSON = function() {
                return EnumDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for EnumDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.EnumDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            EnumDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.EnumDescriptorProto";
            };

            return EnumDescriptorProto;
        })();

        protobuf.EnumValueDescriptorProto = (function() {

            /**
             * Properties of an EnumValueDescriptorProto.
             * @typedef {Object} google.protobuf.EnumValueDescriptorProto.$Properties
             * @property {string|null} [name] EnumValueDescriptorProto name
             * @property {number|null} [number] EnumValueDescriptorProto number
             * @property {google.protobuf.EnumValueOptions.$Properties|null} [options] EnumValueDescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an EnumValueDescriptorProto.
             * @memberof google.protobuf
             * @interface IEnumValueDescriptorProto
             * @augments google.protobuf.EnumValueDescriptorProto.$Properties
             * @deprecated Use google.protobuf.EnumValueDescriptorProto.$Properties instead.
             */

            /**
             * Shape of an EnumValueDescriptorProto.
             * @typedef {google.protobuf.EnumValueDescriptorProto.$Properties} google.protobuf.EnumValueDescriptorProto.$Shape
             */

            /**
             * Constructs a new EnumValueDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents an EnumValueDescriptorProto.
             * @constructor
             * @param {google.protobuf.EnumValueDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const EnumValueDescriptorProto = function (properties) {
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * EnumValueDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @instance
             */
            EnumValueDescriptorProto.prototype.name = "";

            /**
             * EnumValueDescriptorProto number.
             * @member {number} number
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @instance
             */
            EnumValueDescriptorProto.prototype.number = 0;

            /**
             * EnumValueDescriptorProto options.
             * @member {google.protobuf.EnumValueOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @instance
             */
            EnumValueDescriptorProto.prototype.options = null;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape} EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumValueDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.EnumValueDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.number = reader.int32();
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.EnumValueOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape} EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumValueDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates an EnumValueDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.EnumValueDescriptorProto} EnumValueDescriptorProto
             */
            EnumValueDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.EnumValueDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.EnumValueDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.EnumValueDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.number != null)
                    message.number = object.number | 0;
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.EnumValueDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.EnumValueOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from an EnumValueDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @static
             * @param {google.protobuf.EnumValueDescriptorProto} message EnumValueDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EnumValueDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.name = "";
                    object.number = 0;
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.number != null && $Object.hasOwnProperty.call(message, "number"))
                    object.number = message.number;
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.EnumValueOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this EnumValueDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EnumValueDescriptorProto.prototype.toJSON = function() {
                return EnumValueDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for EnumValueDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.EnumValueDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            EnumValueDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.EnumValueDescriptorProto";
            };

            return EnumValueDescriptorProto;
        })();

        protobuf.ServiceDescriptorProto = (function() {

            /**
             * Properties of a ServiceDescriptorProto.
             * @typedef {Object} google.protobuf.ServiceDescriptorProto.$Properties
             * @property {string|null} [name] ServiceDescriptorProto name
             * @property {Array.<google.protobuf.MethodDescriptorProto.$Properties>|null} [method] ServiceDescriptorProto method
             * @property {google.protobuf.ServiceOptions.$Properties|null} [options] ServiceDescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a ServiceDescriptorProto.
             * @memberof google.protobuf
             * @interface IServiceDescriptorProto
             * @augments google.protobuf.ServiceDescriptorProto.$Properties
             * @deprecated Use google.protobuf.ServiceDescriptorProto.$Properties instead.
             */

            /**
             * Shape of a ServiceDescriptorProto.
             * @typedef {google.protobuf.ServiceDescriptorProto.$Properties} google.protobuf.ServiceDescriptorProto.$Shape
             */

            /**
             * Constructs a new ServiceDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents a ServiceDescriptorProto.
             * @constructor
             * @param {google.protobuf.ServiceDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const ServiceDescriptorProto = function (properties) {
                this.method = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * ServiceDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.ServiceDescriptorProto
             * @instance
             */
            ServiceDescriptorProto.prototype.name = "";

            /**
             * ServiceDescriptorProto method.
             * @member {Array.<google.protobuf.MethodDescriptorProto.$Properties>} method
             * @memberof google.protobuf.ServiceDescriptorProto
             * @instance
             */
            ServiceDescriptorProto.prototype.method = $util.emptyArray;

            /**
             * ServiceDescriptorProto options.
             * @member {google.protobuf.ServiceOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.ServiceDescriptorProto
             * @instance
             */
            ServiceDescriptorProto.prototype.options = null;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.ServiceDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape} ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ServiceDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.ServiceDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            if (!(message.method && message.method.length))
                                message.method = [];
                            message.method.push($root.google.protobuf.MethodDescriptorProto.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.ServiceOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.ServiceDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape} ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ServiceDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a ServiceDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.ServiceDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.ServiceDescriptorProto} ServiceDescriptorProto
             */
            ServiceDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.ServiceDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.ServiceDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.ServiceDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.method) {
                    if (!$Array.isArray(object.method))
                        throw $TypeError(".google.protobuf.ServiceDescriptorProto.method: array expected");
                    message.method = $Array(object.method.length);
                    for (let i = 0; i < object.method.length; ++i) {
                        if (!$util.isObject(object.method[i]))
                            throw $TypeError(".google.protobuf.ServiceDescriptorProto.method: object expected");
                        message.method[i] = $root.google.protobuf.MethodDescriptorProto.fromObject(object.method[i], _depth + 1);
                    }
                }
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.ServiceDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.ServiceOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a ServiceDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.ServiceDescriptorProto
             * @static
             * @param {google.protobuf.ServiceDescriptorProto} message ServiceDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ServiceDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.method = [];
                if (options.defaults) {
                    object.name = "";
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.method && message.method.length) {
                    object.method = $Array(message.method.length);
                    for (let j = 0; j < message.method.length; ++j)
                        object.method[j] = $root.google.protobuf.MethodDescriptorProto.toObject(message.method[j], options, _depth + 1);
                }
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.ServiceOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this ServiceDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.ServiceDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ServiceDescriptorProto.prototype.toJSON = function() {
                return ServiceDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for ServiceDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.ServiceDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            ServiceDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.ServiceDescriptorProto";
            };

            return ServiceDescriptorProto;
        })();

        protobuf.MethodDescriptorProto = (function() {

            /**
             * Properties of a MethodDescriptorProto.
             * @typedef {Object} google.protobuf.MethodDescriptorProto.$Properties
             * @property {string|null} [name] MethodDescriptorProto name
             * @property {string|null} [inputType] MethodDescriptorProto inputType
             * @property {string|null} [outputType] MethodDescriptorProto outputType
             * @property {google.protobuf.MethodOptions.$Properties|null} [options] MethodDescriptorProto options
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a MethodDescriptorProto.
             * @memberof google.protobuf
             * @interface IMethodDescriptorProto
             * @augments google.protobuf.MethodDescriptorProto.$Properties
             * @deprecated Use google.protobuf.MethodDescriptorProto.$Properties instead.
             */

            /**
             * Shape of a MethodDescriptorProto.
             * @typedef {google.protobuf.MethodDescriptorProto.$Properties} google.protobuf.MethodDescriptorProto.$Shape
             */

            /**
             * Constructs a new MethodDescriptorProto.
             * @memberof google.protobuf
             * @classdesc Represents a MethodDescriptorProto.
             * @constructor
             * @param {google.protobuf.MethodDescriptorProto.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const MethodDescriptorProto = function (properties) {
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * MethodDescriptorProto name.
             * @member {string} name
             * @memberof google.protobuf.MethodDescriptorProto
             * @instance
             */
            MethodDescriptorProto.prototype.name = "";

            /**
             * MethodDescriptorProto inputType.
             * @member {string} inputType
             * @memberof google.protobuf.MethodDescriptorProto
             * @instance
             */
            MethodDescriptorProto.prototype.inputType = "";

            /**
             * MethodDescriptorProto outputType.
             * @member {string} outputType
             * @memberof google.protobuf.MethodDescriptorProto
             * @instance
             */
            MethodDescriptorProto.prototype.outputType = "";

            /**
             * MethodDescriptorProto options.
             * @member {google.protobuf.MethodOptions.$Properties|null|undefined} options
             * @memberof google.protobuf.MethodDescriptorProto
             * @instance
             */
            MethodDescriptorProto.prototype.options = null;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.MethodDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape} MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MethodDescriptorProto.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.MethodDescriptorProto();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.string();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            message.inputType = reader.string();
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.outputType = reader.string();
                            continue;
                        }
                    case 4: {
                            if (wireType !== 2)
                                break;
                            message.options = $root.google.protobuf.MethodOptions.decode(reader, reader.size(), $undefined, _depth + 1, message.options);
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.MethodDescriptorProto
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape} MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MethodDescriptorProto.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a MethodDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.MethodDescriptorProto
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.MethodDescriptorProto} MethodDescriptorProto
             */
            MethodDescriptorProto.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.MethodDescriptorProto)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.MethodDescriptorProto: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.MethodDescriptorProto();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.inputType != null)
                    message.inputType = $String(object.inputType);
                if (object.outputType != null)
                    message.outputType = $String(object.outputType);
                if (object.options != null) {
                    if (!$util.isObject(object.options))
                        throw $TypeError(".google.protobuf.MethodDescriptorProto.options: object expected");
                    message.options = $root.google.protobuf.MethodOptions.fromObject(object.options, _depth + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a MethodDescriptorProto message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.MethodDescriptorProto
             * @static
             * @param {google.protobuf.MethodDescriptorProto} message MethodDescriptorProto
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            MethodDescriptorProto.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.name = "";
                    object.inputType = "";
                    object.outputType = "";
                    object.options = null;
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.inputType != null && $Object.hasOwnProperty.call(message, "inputType"))
                    object.inputType = message.inputType;
                if (message.outputType != null && $Object.hasOwnProperty.call(message, "outputType"))
                    object.outputType = message.outputType;
                if (message.options != null && $Object.hasOwnProperty.call(message, "options"))
                    object.options = $root.google.protobuf.MethodOptions.toObject(message.options, options, _depth + 1);
                return object;
            };

            /**
             * Converts this MethodDescriptorProto to JSON.
             * @function toJSON
             * @memberof google.protobuf.MethodDescriptorProto
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            MethodDescriptorProto.prototype.toJSON = function() {
                return MethodDescriptorProto.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for MethodDescriptorProto
             * @function getTypeUrl
             * @memberof google.protobuf.MethodDescriptorProto
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            MethodDescriptorProto.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.MethodDescriptorProto";
            };

            return MethodDescriptorProto;
        })();

        protobuf.FileOptions = (function() {

            /**
             * Properties of a FileOptions.
             * @typedef {Object} google.protobuf.FileOptions.$Properties
             * @property {string|null} [javaPackage] FileOptions javaPackage
             * @property {string|null} [javaOuterClassname] FileOptions javaOuterClassname
             * @property {boolean|null} [javaMultipleFiles] FileOptions javaMultipleFiles
             * @property {boolean|null} [javaGenerateEqualsAndHash] FileOptions javaGenerateEqualsAndHash
             * @property {google.protobuf.FileOptions.OptimizeMode|null} [optimizeFor] FileOptions optimizeFor
             * @property {string|null} [goPackage] FileOptions goPackage
             * @property {boolean|null} [ccGenericServices] FileOptions ccGenericServices
             * @property {boolean|null} [javaGenericServices] FileOptions javaGenericServices
             * @property {boolean|null} [pyGenericServices] FileOptions pyGenericServices
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] FileOptions uninterpretedOption
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a FileOptions.
             * @memberof google.protobuf
             * @interface IFileOptions
             * @augments google.protobuf.FileOptions.$Properties
             * @deprecated Use google.protobuf.FileOptions.$Properties instead.
             */

            /**
             * Shape of a FileOptions.
             * @typedef {google.protobuf.FileOptions.$Properties} google.protobuf.FileOptions.$Shape
             */

            /**
             * Constructs a new FileOptions.
             * @memberof google.protobuf
             * @classdesc Represents a FileOptions.
             * @constructor
             * @param {google.protobuf.FileOptions.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const FileOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * FileOptions javaPackage.
             * @member {string} javaPackage
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.javaPackage = "";

            /**
             * FileOptions javaOuterClassname.
             * @member {string} javaOuterClassname
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.javaOuterClassname = "";

            /**
             * FileOptions javaMultipleFiles.
             * @member {boolean} javaMultipleFiles
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.javaMultipleFiles = false;

            /**
             * FileOptions javaGenerateEqualsAndHash.
             * @member {boolean} javaGenerateEqualsAndHash
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.javaGenerateEqualsAndHash = false;

            /**
             * FileOptions optimizeFor.
             * @member {google.protobuf.FileOptions.OptimizeMode} optimizeFor
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.optimizeFor = 1;

            /**
             * FileOptions goPackage.
             * @member {string} goPackage
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.goPackage = "";

            /**
             * FileOptions ccGenericServices.
             * @member {boolean} ccGenericServices
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.ccGenericServices = false;

            /**
             * FileOptions javaGenericServices.
             * @member {boolean} javaGenericServices
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.javaGenericServices = false;

            /**
             * FileOptions pyGenericServices.
             * @member {boolean} pyGenericServices
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.pyGenericServices = false;

            /**
             * FileOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.FileOptions
             * @instance
             */
            FileOptions.prototype.uninterpretedOption = $util.emptyArray;

            /**
             * Decodes a FileOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.FileOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape} FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message, value;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.FileOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            message.javaPackage = reader.string();
                            continue;
                        }
                    case 8: {
                            if (wireType !== 2)
                                break;
                            message.javaOuterClassname = reader.string();
                            continue;
                        }
                    case 10: {
                            if (wireType !== 0)
                                break;
                            message.javaMultipleFiles = reader.bool();
                            continue;
                        }
                    case 20: {
                            if (wireType !== 0)
                                break;
                            message.javaGenerateEqualsAndHash = reader.bool();
                            continue;
                        }
                    case 9: {
                            if (wireType !== 0)
                                break;
                            value = reader.int32();
                            if ($root.google.protobuf.FileOptions.OptimizeMode[value] !== $undefined)
                                message.optimizeFor = value;
                            else if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                            continue;
                        }
                    case 11: {
                            if (wireType !== 2)
                                break;
                            message.goPackage = reader.string();
                            continue;
                        }
                    case 16: {
                            if (wireType !== 0)
                                break;
                            message.ccGenericServices = reader.bool();
                            continue;
                        }
                    case 17: {
                            if (wireType !== 0)
                                break;
                            message.javaGenericServices = reader.bool();
                            continue;
                        }
                    case 18: {
                            if (wireType !== 0)
                                break;
                            message.pyGenericServices = reader.bool();
                            continue;
                        }
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a FileOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.FileOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape} FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FileOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a FileOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.FileOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.FileOptions} FileOptions
             */
            FileOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.FileOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.FileOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.FileOptions();
                if (object.javaPackage != null)
                    message.javaPackage = $String(object.javaPackage);
                if (object.javaOuterClassname != null)
                    message.javaOuterClassname = $String(object.javaOuterClassname);
                if (object.javaMultipleFiles != null)
                    message.javaMultipleFiles = $Boolean(object.javaMultipleFiles);
                if (object.javaGenerateEqualsAndHash != null)
                    message.javaGenerateEqualsAndHash = $Boolean(object.javaGenerateEqualsAndHash);
                switch (object.optimizeFor) {
                case "SPEED":
                case 1:
                    message.optimizeFor = 1;
                    break;
                case "CODE_SIZE":
                case 2:
                    message.optimizeFor = 2;
                    break;
                case "LITE_RUNTIME":
                case 3:
                    message.optimizeFor = 3;
                    break;
                default:
                }
                if (object.goPackage != null)
                    message.goPackage = $String(object.goPackage);
                if (object.ccGenericServices != null)
                    message.ccGenericServices = $Boolean(object.ccGenericServices);
                if (object.javaGenericServices != null)
                    message.javaGenericServices = $Boolean(object.javaGenericServices);
                if (object.pyGenericServices != null)
                    message.pyGenericServices = $Boolean(object.pyGenericServices);
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.FileOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.FileOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a FileOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.FileOptions
             * @static
             * @param {google.protobuf.FileOptions} message FileOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            FileOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (options.defaults) {
                    object.javaPackage = "";
                    object.javaOuterClassname = "";
                    object.optimizeFor = options.enums === $String ? "SPEED" : 1;
                    object.javaMultipleFiles = false;
                    object.goPackage = "";
                    object.ccGenericServices = false;
                    object.javaGenericServices = false;
                    object.pyGenericServices = false;
                    object.javaGenerateEqualsAndHash = false;
                }
                if (message.javaPackage != null && $Object.hasOwnProperty.call(message, "javaPackage"))
                    object.javaPackage = message.javaPackage;
                if (message.javaOuterClassname != null && $Object.hasOwnProperty.call(message, "javaOuterClassname"))
                    object.javaOuterClassname = message.javaOuterClassname;
                if (message.optimizeFor != null && $Object.hasOwnProperty.call(message, "optimizeFor"))
                    object.optimizeFor = options.enums === $String ? $root.google.protobuf.FileOptions.OptimizeMode[message.optimizeFor] === $undefined ? message.optimizeFor : $root.google.protobuf.FileOptions.OptimizeMode[message.optimizeFor] : message.optimizeFor;
                if (message.javaMultipleFiles != null && $Object.hasOwnProperty.call(message, "javaMultipleFiles"))
                    object.javaMultipleFiles = message.javaMultipleFiles;
                if (message.goPackage != null && $Object.hasOwnProperty.call(message, "goPackage"))
                    object.goPackage = message.goPackage;
                if (message.ccGenericServices != null && $Object.hasOwnProperty.call(message, "ccGenericServices"))
                    object.ccGenericServices = message.ccGenericServices;
                if (message.javaGenericServices != null && $Object.hasOwnProperty.call(message, "javaGenericServices"))
                    object.javaGenericServices = message.javaGenericServices;
                if (message.pyGenericServices != null && $Object.hasOwnProperty.call(message, "pyGenericServices"))
                    object.pyGenericServices = message.pyGenericServices;
                if (message.javaGenerateEqualsAndHash != null && $Object.hasOwnProperty.call(message, "javaGenerateEqualsAndHash"))
                    object.javaGenerateEqualsAndHash = message.javaGenerateEqualsAndHash;
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this FileOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.FileOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            FileOptions.prototype.toJSON = function() {
                return FileOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for FileOptions
             * @function getTypeUrl
             * @memberof google.protobuf.FileOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            FileOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.FileOptions";
            };

            /**
             * OptimizeMode enum.
             * @name google.protobuf.FileOptions.OptimizeMode
             * @enum {number}
             * @property {number} SPEED=1 SPEED value
             * @property {number} CODE_SIZE=2 CODE_SIZE value
             * @property {number} LITE_RUNTIME=3 LITE_RUNTIME value
             */
            FileOptions.OptimizeMode = (function() {
                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[1] = "SPEED"] = 1;
                values[valuesById[2] = "CODE_SIZE"] = 2;
                values[valuesById[3] = "LITE_RUNTIME"] = 3;
                return values;
            })();

            return FileOptions;
        })();

        protobuf.MessageOptions = (function() {

            /**
             * Properties of a MessageOptions.
             * @typedef {Object} google.protobuf.MessageOptions.$Properties
             * @property {boolean|null} [messageSetWireFormat] MessageOptions messageSetWireFormat
             * @property {boolean|null} [noStandardDescriptorAccessor] MessageOptions noStandardDescriptorAccessor
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] MessageOptions uninterpretedOption
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.skipMessageInComparison"] MessageOptions .org.jetbrains.kotlin.metadata.skipMessageInComparison
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a MessageOptions.
             * @memberof google.protobuf
             * @interface IMessageOptions
             * @augments google.protobuf.MessageOptions.$Properties
             * @deprecated Use google.protobuf.MessageOptions.$Properties instead.
             */

            /**
             * Shape of a MessageOptions.
             * @typedef {google.protobuf.MessageOptions.$Properties} google.protobuf.MessageOptions.$Shape
             */

            /**
             * Constructs a new MessageOptions.
             * @memberof google.protobuf
             * @classdesc Represents a MessageOptions.
             * @constructor
             * @param {google.protobuf.MessageOptions.$Properties=} [properties] Properties to set
             * @property {boolean} ".org.jetbrains.kotlin.metadata.skipMessageInComparison" MessageOptions .org.jetbrains.kotlin.metadata.skipMessageInComparison
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const MessageOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * MessageOptions messageSetWireFormat.
             * @member {boolean} messageSetWireFormat
             * @memberof google.protobuf.MessageOptions
             * @instance
             */
            MessageOptions.prototype.messageSetWireFormat = false;

            /**
             * MessageOptions noStandardDescriptorAccessor.
             * @member {boolean} noStandardDescriptorAccessor
             * @memberof google.protobuf.MessageOptions
             * @instance
             */
            MessageOptions.prototype.noStandardDescriptorAccessor = false;

            /**
             * MessageOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.MessageOptions
             * @instance
             */
            MessageOptions.prototype.uninterpretedOption = $util.emptyArray;

            MessageOptions.prototype[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] = false;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.MessageOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape} MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MessageOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.MessageOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.messageSetWireFormat = reader.bool();
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.noStandardDescriptorAccessor = reader.bool();
                            continue;
                        }
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 50100: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] = reader.bool();
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a MessageOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.MessageOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape} MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MessageOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a MessageOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.MessageOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.MessageOptions} MessageOptions
             */
            MessageOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.MessageOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.MessageOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.MessageOptions();
                if (object.messageSetWireFormat != null)
                    message.messageSetWireFormat = $Boolean(object.messageSetWireFormat);
                if (object.noStandardDescriptorAccessor != null)
                    message.noStandardDescriptorAccessor = $Boolean(object.noStandardDescriptorAccessor);
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.MessageOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.MessageOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                if (object[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] != null)
                    message[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] = $Boolean(object[".org.jetbrains.kotlin.metadata.skipMessageInComparison"]);
                return message;
            };

            /**
             * Creates a plain object from a MessageOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.MessageOptions
             * @static
             * @param {google.protobuf.MessageOptions} message MessageOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            MessageOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (options.defaults) {
                    object.messageSetWireFormat = false;
                    object.noStandardDescriptorAccessor = false;
                    object[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] = false;
                }
                if (message.messageSetWireFormat != null && $Object.hasOwnProperty.call(message, "messageSetWireFormat"))
                    object.messageSetWireFormat = message.messageSetWireFormat;
                if (message.noStandardDescriptorAccessor != null && $Object.hasOwnProperty.call(message, "noStandardDescriptorAccessor"))
                    object.noStandardDescriptorAccessor = message.noStandardDescriptorAccessor;
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                if (message[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.skipMessageInComparison"))
                    object[".org.jetbrains.kotlin.metadata.skipMessageInComparison"] = message[".org.jetbrains.kotlin.metadata.skipMessageInComparison"];
                return object;
            };

            /**
             * Converts this MessageOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.MessageOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            MessageOptions.prototype.toJSON = function() {
                return MessageOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for MessageOptions
             * @function getTypeUrl
             * @memberof google.protobuf.MessageOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            MessageOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.MessageOptions";
            };

            return MessageOptions;
        })();

        protobuf.FieldOptions = (function() {

            /**
             * Properties of a FieldOptions.
             * @typedef {Object} google.protobuf.FieldOptions.$Properties
             * @property {google.protobuf.FieldOptions.CType|null} [ctype] FieldOptions ctype
             * @property {boolean|null} [packed] FieldOptions packed
             * @property {boolean|null} [lazy] FieldOptions lazy
             * @property {boolean|null} [deprecated] FieldOptions deprecated
             * @property {string|null} [experimentalMapKey] FieldOptions experimentalMapKey
             * @property {boolean|null} [weak] FieldOptions weak
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] FieldOptions uninterpretedOption
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.skipInComparison"] FieldOptions .org.jetbrains.kotlin.metadata.skipInComparison
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.nameIdInTable"] FieldOptions .org.jetbrains.kotlin.metadata.nameIdInTable
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.fqNameIdInTable"] FieldOptions .org.jetbrains.kotlin.metadata.fqNameIdInTable
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.stringIdInTable"] FieldOptions .org.jetbrains.kotlin.metadata.stringIdInTable
             * @property {boolean|null} [".org.jetbrains.kotlin.metadata.typeIdInTable"] FieldOptions .org.jetbrains.kotlin.metadata.typeIdInTable
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a FieldOptions.
             * @memberof google.protobuf
             * @interface IFieldOptions
             * @augments google.protobuf.FieldOptions.$Properties
             * @deprecated Use google.protobuf.FieldOptions.$Properties instead.
             */

            /**
             * Shape of a FieldOptions.
             * @typedef {google.protobuf.FieldOptions.$Properties} google.protobuf.FieldOptions.$Shape
             */

            /**
             * Constructs a new FieldOptions.
             * @memberof google.protobuf
             * @classdesc Represents a FieldOptions.
             * @constructor
             * @param {google.protobuf.FieldOptions.$Properties=} [properties] Properties to set
             * @property {boolean} ".org.jetbrains.kotlin.metadata.skipInComparison" FieldOptions .org.jetbrains.kotlin.metadata.skipInComparison
             * @property {boolean} ".org.jetbrains.kotlin.metadata.nameIdInTable" FieldOptions .org.jetbrains.kotlin.metadata.nameIdInTable
             * @property {boolean} ".org.jetbrains.kotlin.metadata.fqNameIdInTable" FieldOptions .org.jetbrains.kotlin.metadata.fqNameIdInTable
             * @property {boolean} ".org.jetbrains.kotlin.metadata.stringIdInTable" FieldOptions .org.jetbrains.kotlin.metadata.stringIdInTable
             * @property {boolean} ".org.jetbrains.kotlin.metadata.typeIdInTable" FieldOptions .org.jetbrains.kotlin.metadata.typeIdInTable
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const FieldOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * FieldOptions ctype.
             * @member {google.protobuf.FieldOptions.CType} ctype
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.ctype = 0;

            /**
             * FieldOptions packed.
             * @member {boolean} packed
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.packed = false;

            /**
             * FieldOptions lazy.
             * @member {boolean} lazy
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.lazy = false;

            /**
             * FieldOptions deprecated.
             * @member {boolean} deprecated
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.deprecated = false;

            /**
             * FieldOptions experimentalMapKey.
             * @member {string} experimentalMapKey
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.experimentalMapKey = "";

            /**
             * FieldOptions weak.
             * @member {boolean} weak
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.weak = false;

            /**
             * FieldOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.FieldOptions
             * @instance
             */
            FieldOptions.prototype.uninterpretedOption = $util.emptyArray;

            FieldOptions.prototype[".org.jetbrains.kotlin.metadata.skipInComparison"] = false;
            FieldOptions.prototype[".org.jetbrains.kotlin.metadata.nameIdInTable"] = false;
            FieldOptions.prototype[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] = false;
            FieldOptions.prototype[".org.jetbrains.kotlin.metadata.stringIdInTable"] = false;
            FieldOptions.prototype[".org.jetbrains.kotlin.metadata.typeIdInTable"] = false;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.FieldOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape} FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FieldOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message, value;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.FieldOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            value = reader.int32();
                            if ($root.google.protobuf.FieldOptions.CType[value] !== $undefined)
                                message.ctype = value;
                            else if (!reader.discardUnknown) {
                                $util.makeProp(message, "$unknowns", false);
                                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                            }
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.packed = reader.bool();
                            continue;
                        }
                    case 5: {
                            if (wireType !== 0)
                                break;
                            message.lazy = reader.bool();
                            continue;
                        }
                    case 3: {
                            if (wireType !== 0)
                                break;
                            message.deprecated = reader.bool();
                            continue;
                        }
                    case 9: {
                            if (wireType !== 2)
                                break;
                            message.experimentalMapKey = reader.string();
                            continue;
                        }
                    case 10: {
                            if (wireType !== 0)
                                break;
                            message.weak = reader.bool();
                            continue;
                        }
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 50000: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.skipInComparison"] = reader.bool();
                            continue;
                        }
                    case 50001: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.nameIdInTable"] = reader.bool();
                            continue;
                        }
                    case 50002: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] = reader.bool();
                            continue;
                        }
                    case 50003: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.stringIdInTable"] = reader.bool();
                            continue;
                        }
                    case 50004: {
                            if (wireType !== 0)
                                break;
                            message[".org.jetbrains.kotlin.metadata.typeIdInTable"] = reader.bool();
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a FieldOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.FieldOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape} FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            FieldOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a FieldOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.FieldOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.FieldOptions} FieldOptions
             */
            FieldOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.FieldOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.FieldOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.FieldOptions();
                switch (object.ctype) {
                case "STRING":
                case 0:
                    message.ctype = 0;
                    break;
                case "CORD":
                case 1:
                    message.ctype = 1;
                    break;
                case "STRING_PIECE":
                case 2:
                    message.ctype = 2;
                    break;
                default:
                }
                if (object.packed != null)
                    message.packed = $Boolean(object.packed);
                if (object.lazy != null)
                    message.lazy = $Boolean(object.lazy);
                if (object.deprecated != null)
                    message.deprecated = $Boolean(object.deprecated);
                if (object.experimentalMapKey != null)
                    message.experimentalMapKey = $String(object.experimentalMapKey);
                if (object.weak != null)
                    message.weak = $Boolean(object.weak);
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.FieldOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.FieldOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                if (object[".org.jetbrains.kotlin.metadata.skipInComparison"] != null)
                    message[".org.jetbrains.kotlin.metadata.skipInComparison"] = $Boolean(object[".org.jetbrains.kotlin.metadata.skipInComparison"]);
                if (object[".org.jetbrains.kotlin.metadata.nameIdInTable"] != null)
                    message[".org.jetbrains.kotlin.metadata.nameIdInTable"] = $Boolean(object[".org.jetbrains.kotlin.metadata.nameIdInTable"]);
                if (object[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] != null)
                    message[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] = $Boolean(object[".org.jetbrains.kotlin.metadata.fqNameIdInTable"]);
                if (object[".org.jetbrains.kotlin.metadata.stringIdInTable"] != null)
                    message[".org.jetbrains.kotlin.metadata.stringIdInTable"] = $Boolean(object[".org.jetbrains.kotlin.metadata.stringIdInTable"]);
                if (object[".org.jetbrains.kotlin.metadata.typeIdInTable"] != null)
                    message[".org.jetbrains.kotlin.metadata.typeIdInTable"] = $Boolean(object[".org.jetbrains.kotlin.metadata.typeIdInTable"]);
                return message;
            };

            /**
             * Creates a plain object from a FieldOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.FieldOptions
             * @static
             * @param {google.protobuf.FieldOptions} message FieldOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            FieldOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (options.defaults) {
                    object.ctype = options.enums === $String ? "STRING" : 0;
                    object.packed = false;
                    object.deprecated = false;
                    object.lazy = false;
                    object.experimentalMapKey = "";
                    object.weak = false;
                    object[".org.jetbrains.kotlin.metadata.skipInComparison"] = false;
                    object[".org.jetbrains.kotlin.metadata.nameIdInTable"] = false;
                    object[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] = false;
                    object[".org.jetbrains.kotlin.metadata.stringIdInTable"] = false;
                    object[".org.jetbrains.kotlin.metadata.typeIdInTable"] = false;
                }
                if (message.ctype != null && $Object.hasOwnProperty.call(message, "ctype"))
                    object.ctype = options.enums === $String ? $root.google.protobuf.FieldOptions.CType[message.ctype] === $undefined ? message.ctype : $root.google.protobuf.FieldOptions.CType[message.ctype] : message.ctype;
                if (message.packed != null && $Object.hasOwnProperty.call(message, "packed"))
                    object.packed = message.packed;
                if (message.deprecated != null && $Object.hasOwnProperty.call(message, "deprecated"))
                    object.deprecated = message.deprecated;
                if (message.lazy != null && $Object.hasOwnProperty.call(message, "lazy"))
                    object.lazy = message.lazy;
                if (message.experimentalMapKey != null && $Object.hasOwnProperty.call(message, "experimentalMapKey"))
                    object.experimentalMapKey = message.experimentalMapKey;
                if (message.weak != null && $Object.hasOwnProperty.call(message, "weak"))
                    object.weak = message.weak;
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                if (message[".org.jetbrains.kotlin.metadata.skipInComparison"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.skipInComparison"))
                    object[".org.jetbrains.kotlin.metadata.skipInComparison"] = message[".org.jetbrains.kotlin.metadata.skipInComparison"];
                if (message[".org.jetbrains.kotlin.metadata.nameIdInTable"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.nameIdInTable"))
                    object[".org.jetbrains.kotlin.metadata.nameIdInTable"] = message[".org.jetbrains.kotlin.metadata.nameIdInTable"];
                if (message[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.fqNameIdInTable"))
                    object[".org.jetbrains.kotlin.metadata.fqNameIdInTable"] = message[".org.jetbrains.kotlin.metadata.fqNameIdInTable"];
                if (message[".org.jetbrains.kotlin.metadata.stringIdInTable"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.stringIdInTable"))
                    object[".org.jetbrains.kotlin.metadata.stringIdInTable"] = message[".org.jetbrains.kotlin.metadata.stringIdInTable"];
                if (message[".org.jetbrains.kotlin.metadata.typeIdInTable"] != null && $Object.hasOwnProperty.call(message, ".org.jetbrains.kotlin.metadata.typeIdInTable"))
                    object[".org.jetbrains.kotlin.metadata.typeIdInTable"] = message[".org.jetbrains.kotlin.metadata.typeIdInTable"];
                return object;
            };

            /**
             * Converts this FieldOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.FieldOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            FieldOptions.prototype.toJSON = function() {
                return FieldOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for FieldOptions
             * @function getTypeUrl
             * @memberof google.protobuf.FieldOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            FieldOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.FieldOptions";
            };

            /**
             * CType enum.
             * @name google.protobuf.FieldOptions.CType
             * @enum {number}
             * @property {number} STRING=0 STRING value
             * @property {number} CORD=1 CORD value
             * @property {number} STRING_PIECE=2 STRING_PIECE value
             */
            FieldOptions.CType = (function() {
                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "STRING"] = 0;
                values[valuesById[1] = "CORD"] = 1;
                values[valuesById[2] = "STRING_PIECE"] = 2;
                return values;
            })();

            return FieldOptions;
        })();

        protobuf.EnumOptions = (function() {

            /**
             * Properties of an EnumOptions.
             * @typedef {Object} google.protobuf.EnumOptions.$Properties
             * @property {boolean|null} [allowAlias] EnumOptions allowAlias
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] EnumOptions uninterpretedOption
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an EnumOptions.
             * @memberof google.protobuf
             * @interface IEnumOptions
             * @augments google.protobuf.EnumOptions.$Properties
             * @deprecated Use google.protobuf.EnumOptions.$Properties instead.
             */

            /**
             * Shape of an EnumOptions.
             * @typedef {google.protobuf.EnumOptions.$Properties} google.protobuf.EnumOptions.$Shape
             */

            /**
             * Constructs a new EnumOptions.
             * @memberof google.protobuf
             * @classdesc Represents an EnumOptions.
             * @constructor
             * @param {google.protobuf.EnumOptions.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const EnumOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * EnumOptions allowAlias.
             * @member {boolean} allowAlias
             * @memberof google.protobuf.EnumOptions
             * @instance
             */
            EnumOptions.prototype.allowAlias = true;

            /**
             * EnumOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.EnumOptions
             * @instance
             */
            EnumOptions.prototype.uninterpretedOption = $util.emptyArray;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.EnumOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape} EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.EnumOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.allowAlias = reader.bool();
                            continue;
                        }
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an EnumOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.EnumOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape} EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates an EnumOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.EnumOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.EnumOptions} EnumOptions
             */
            EnumOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.EnumOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.EnumOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.EnumOptions();
                if (object.allowAlias != null)
                    message.allowAlias = $Boolean(object.allowAlias);
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.EnumOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.EnumOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from an EnumOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.EnumOptions
             * @static
             * @param {google.protobuf.EnumOptions} message EnumOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EnumOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (options.defaults)
                    object.allowAlias = true;
                if (message.allowAlias != null && $Object.hasOwnProperty.call(message, "allowAlias"))
                    object.allowAlias = message.allowAlias;
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this EnumOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.EnumOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EnumOptions.prototype.toJSON = function() {
                return EnumOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for EnumOptions
             * @function getTypeUrl
             * @memberof google.protobuf.EnumOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            EnumOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.EnumOptions";
            };

            return EnumOptions;
        })();

        protobuf.EnumValueOptions = (function() {

            /**
             * Properties of an EnumValueOptions.
             * @typedef {Object} google.protobuf.EnumValueOptions.$Properties
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] EnumValueOptions uninterpretedOption
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an EnumValueOptions.
             * @memberof google.protobuf
             * @interface IEnumValueOptions
             * @augments google.protobuf.EnumValueOptions.$Properties
             * @deprecated Use google.protobuf.EnumValueOptions.$Properties instead.
             */

            /**
             * Shape of an EnumValueOptions.
             * @typedef {google.protobuf.EnumValueOptions.$Properties} google.protobuf.EnumValueOptions.$Shape
             */

            /**
             * Constructs a new EnumValueOptions.
             * @memberof google.protobuf
             * @classdesc Represents an EnumValueOptions.
             * @constructor
             * @param {google.protobuf.EnumValueOptions.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const EnumValueOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * EnumValueOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.EnumValueOptions
             * @instance
             */
            EnumValueOptions.prototype.uninterpretedOption = $util.emptyArray;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.EnumValueOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape} EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumValueOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.EnumValueOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.EnumValueOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape} EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnumValueOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates an EnumValueOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.EnumValueOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.EnumValueOptions} EnumValueOptions
             */
            EnumValueOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.EnumValueOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.EnumValueOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.EnumValueOptions();
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.EnumValueOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.EnumValueOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from an EnumValueOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.EnumValueOptions
             * @static
             * @param {google.protobuf.EnumValueOptions} message EnumValueOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EnumValueOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this EnumValueOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.EnumValueOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EnumValueOptions.prototype.toJSON = function() {
                return EnumValueOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for EnumValueOptions
             * @function getTypeUrl
             * @memberof google.protobuf.EnumValueOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            EnumValueOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.EnumValueOptions";
            };

            return EnumValueOptions;
        })();

        protobuf.ServiceOptions = (function() {

            /**
             * Properties of a ServiceOptions.
             * @typedef {Object} google.protobuf.ServiceOptions.$Properties
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] ServiceOptions uninterpretedOption
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a ServiceOptions.
             * @memberof google.protobuf
             * @interface IServiceOptions
             * @augments google.protobuf.ServiceOptions.$Properties
             * @deprecated Use google.protobuf.ServiceOptions.$Properties instead.
             */

            /**
             * Shape of a ServiceOptions.
             * @typedef {google.protobuf.ServiceOptions.$Properties} google.protobuf.ServiceOptions.$Shape
             */

            /**
             * Constructs a new ServiceOptions.
             * @memberof google.protobuf
             * @classdesc Represents a ServiceOptions.
             * @constructor
             * @param {google.protobuf.ServiceOptions.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const ServiceOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * ServiceOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.ServiceOptions
             * @instance
             */
            ServiceOptions.prototype.uninterpretedOption = $util.emptyArray;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.ServiceOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape} ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ServiceOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.ServiceOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.ServiceOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape} ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ServiceOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a ServiceOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.ServiceOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.ServiceOptions} ServiceOptions
             */
            ServiceOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.ServiceOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.ServiceOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.ServiceOptions();
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.ServiceOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.ServiceOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a ServiceOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.ServiceOptions
             * @static
             * @param {google.protobuf.ServiceOptions} message ServiceOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ServiceOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this ServiceOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.ServiceOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ServiceOptions.prototype.toJSON = function() {
                return ServiceOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for ServiceOptions
             * @function getTypeUrl
             * @memberof google.protobuf.ServiceOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            ServiceOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.ServiceOptions";
            };

            return ServiceOptions;
        })();

        protobuf.MethodOptions = (function() {

            /**
             * Properties of a MethodOptions.
             * @typedef {Object} google.protobuf.MethodOptions.$Properties
             * @property {Array.<google.protobuf.UninterpretedOption.$Properties>|null} [uninterpretedOption] MethodOptions uninterpretedOption
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a MethodOptions.
             * @memberof google.protobuf
             * @interface IMethodOptions
             * @augments google.protobuf.MethodOptions.$Properties
             * @deprecated Use google.protobuf.MethodOptions.$Properties instead.
             */

            /**
             * Shape of a MethodOptions.
             * @typedef {google.protobuf.MethodOptions.$Properties} google.protobuf.MethodOptions.$Shape
             */

            /**
             * Constructs a new MethodOptions.
             * @memberof google.protobuf
             * @classdesc Represents a MethodOptions.
             * @constructor
             * @param {google.protobuf.MethodOptions.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const MethodOptions = function (properties) {
                this.uninterpretedOption = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * MethodOptions uninterpretedOption.
             * @member {Array.<google.protobuf.UninterpretedOption.$Properties>} uninterpretedOption
             * @memberof google.protobuf.MethodOptions
             * @instance
             */
            MethodOptions.prototype.uninterpretedOption = $util.emptyArray;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.MethodOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape} MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MethodOptions.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.MethodOptions();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 999: {
                            if (wireType !== 2)
                                break;
                            if (!(message.uninterpretedOption && message.uninterpretedOption.length))
                                message.uninterpretedOption = [];
                            message.uninterpretedOption.push($root.google.protobuf.UninterpretedOption.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a MethodOptions message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.MethodOptions
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape} MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MethodOptions.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a MethodOptions message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.MethodOptions
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.MethodOptions} MethodOptions
             */
            MethodOptions.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.MethodOptions)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.MethodOptions: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.MethodOptions();
                if (object.uninterpretedOption) {
                    if (!$Array.isArray(object.uninterpretedOption))
                        throw $TypeError(".google.protobuf.MethodOptions.uninterpretedOption: array expected");
                    message.uninterpretedOption = $Array(object.uninterpretedOption.length);
                    for (let i = 0; i < object.uninterpretedOption.length; ++i) {
                        if (!$util.isObject(object.uninterpretedOption[i]))
                            throw $TypeError(".google.protobuf.MethodOptions.uninterpretedOption: object expected");
                        message.uninterpretedOption[i] = $root.google.protobuf.UninterpretedOption.fromObject(object.uninterpretedOption[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a MethodOptions message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.MethodOptions
             * @static
             * @param {google.protobuf.MethodOptions} message MethodOptions
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            MethodOptions.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.uninterpretedOption = [];
                if (message.uninterpretedOption && message.uninterpretedOption.length) {
                    object.uninterpretedOption = $Array(message.uninterpretedOption.length);
                    for (let j = 0; j < message.uninterpretedOption.length; ++j)
                        object.uninterpretedOption[j] = $root.google.protobuf.UninterpretedOption.toObject(message.uninterpretedOption[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this MethodOptions to JSON.
             * @function toJSON
             * @memberof google.protobuf.MethodOptions
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            MethodOptions.prototype.toJSON = function() {
                return MethodOptions.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for MethodOptions
             * @function getTypeUrl
             * @memberof google.protobuf.MethodOptions
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            MethodOptions.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.MethodOptions";
            };

            return MethodOptions;
        })();

        protobuf.UninterpretedOption = (function() {

            /**
             * Properties of an UninterpretedOption.
             * @typedef {Object} google.protobuf.UninterpretedOption.$Properties
             * @property {Array.<google.protobuf.UninterpretedOption.NamePart.$Properties>|null} [name] UninterpretedOption name
             * @property {string|null} [identifierValue] UninterpretedOption identifierValue
             * @property {number|Long|null} [positiveIntValue] UninterpretedOption positiveIntValue
             * @property {number|Long|null} [negativeIntValue] UninterpretedOption negativeIntValue
             * @property {number|null} [doubleValue] UninterpretedOption doubleValue
             * @property {Uint8Array|null} [stringValue] UninterpretedOption stringValue
             * @property {string|null} [aggregateValue] UninterpretedOption aggregateValue
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an UninterpretedOption.
             * @memberof google.protobuf
             * @interface IUninterpretedOption
             * @augments google.protobuf.UninterpretedOption.$Properties
             * @deprecated Use google.protobuf.UninterpretedOption.$Properties instead.
             */

            /**
             * Shape of an UninterpretedOption.
             * @typedef {google.protobuf.UninterpretedOption.$Properties} google.protobuf.UninterpretedOption.$Shape
             */

            /**
             * Constructs a new UninterpretedOption.
             * @memberof google.protobuf
             * @classdesc Represents an UninterpretedOption.
             * @constructor
             * @param {google.protobuf.UninterpretedOption.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const UninterpretedOption = function (properties) {
                this.name = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * UninterpretedOption name.
             * @member {Array.<google.protobuf.UninterpretedOption.NamePart.$Properties>} name
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.name = $util.emptyArray;

            /**
             * UninterpretedOption identifierValue.
             * @member {string} identifierValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.identifierValue = "";

            /**
             * UninterpretedOption positiveIntValue.
             * @member {number|Long} positiveIntValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.positiveIntValue = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

            /**
             * UninterpretedOption negativeIntValue.
             * @member {number|Long} negativeIntValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.negativeIntValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * UninterpretedOption doubleValue.
             * @member {number} doubleValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.doubleValue = 0;

            /**
             * UninterpretedOption stringValue.
             * @member {Uint8Array} stringValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.stringValue = $util.newBuffer([]);

            /**
             * UninterpretedOption aggregateValue.
             * @member {string} aggregateValue
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             */
            UninterpretedOption.prototype.aggregateValue = "";

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.UninterpretedOption
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape} UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            UninterpretedOption.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.UninterpretedOption();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 2: {
                            if (wireType !== 2)
                                break;
                            if (!(message.name && message.name.length))
                                message.name = [];
                            message.name.push($root.google.protobuf.UninterpretedOption.NamePart.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.identifierValue = reader.string();
                            continue;
                        }
                    case 4: {
                            if (wireType !== 0)
                                break;
                            message.positiveIntValue = reader.uint64();
                            continue;
                        }
                    case 5: {
                            if (wireType !== 0)
                                break;
                            message.negativeIntValue = reader.int64();
                            continue;
                        }
                    case 6: {
                            if (wireType !== 1)
                                break;
                            message.doubleValue = reader.double();
                            continue;
                        }
                    case 7: {
                            if (wireType !== 2)
                                break;
                            message.stringValue = reader.bytes();
                            continue;
                        }
                    case 8: {
                            if (wireType !== 2)
                                break;
                            message.aggregateValue = reader.string();
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.UninterpretedOption
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape} UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            UninterpretedOption.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates an UninterpretedOption message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.UninterpretedOption
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.UninterpretedOption} UninterpretedOption
             */
            UninterpretedOption.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.UninterpretedOption)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.UninterpretedOption: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.UninterpretedOption();
                if (object.name) {
                    if (!$Array.isArray(object.name))
                        throw $TypeError(".google.protobuf.UninterpretedOption.name: array expected");
                    message.name = $Array(object.name.length);
                    for (let i = 0; i < object.name.length; ++i) {
                        if (!$util.isObject(object.name[i]))
                            throw $TypeError(".google.protobuf.UninterpretedOption.name: object expected");
                        message.name[i] = $root.google.protobuf.UninterpretedOption.NamePart.fromObject(object.name[i], _depth + 1);
                    }
                }
                if (object.identifierValue != null)
                    message.identifierValue = $String(object.identifierValue);
                if (object.positiveIntValue != null)
                    if ($util.Long)
                        message.positiveIntValue = $util.Long.fromValue(object.positiveIntValue, true);
                    else if (typeof object.positiveIntValue === "string")
                        message.positiveIntValue = $parseInt(object.positiveIntValue, 10);
                    else if (typeof object.positiveIntValue === "number")
                        message.positiveIntValue = object.positiveIntValue;
                    else if (typeof object.positiveIntValue === "object")
                        message.positiveIntValue = new $util.LongBits(object.positiveIntValue.low >>> 0, object.positiveIntValue.high >>> 0).toNumber(true);
                if (object.negativeIntValue != null)
                    if ($util.Long)
                        message.negativeIntValue = $util.Long.fromValue(object.negativeIntValue, false);
                    else if (typeof object.negativeIntValue === "string")
                        message.negativeIntValue = $parseInt(object.negativeIntValue, 10);
                    else if (typeof object.negativeIntValue === "number")
                        message.negativeIntValue = object.negativeIntValue;
                    else if (typeof object.negativeIntValue === "object")
                        message.negativeIntValue = new $util.LongBits(object.negativeIntValue.low >>> 0, object.negativeIntValue.high >>> 0).toNumber();
                if (object.doubleValue != null)
                    message.doubleValue = $Number(object.doubleValue);
                if (object.stringValue != null)
                    if (typeof object.stringValue === "string")
                        $util.base64.decode(object.stringValue, message.stringValue = $util.newBuffer($util.base64.length(object.stringValue)), 0);
                    else if (object.stringValue.length >= 0)
                        message.stringValue = object.stringValue;
                if (object.aggregateValue != null)
                    message.aggregateValue = $String(object.aggregateValue);
                return message;
            };

            /**
             * Creates a plain object from an UninterpretedOption message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.UninterpretedOption
             * @static
             * @param {google.protobuf.UninterpretedOption} message UninterpretedOption
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            UninterpretedOption.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.name = [];
                if (options.defaults) {
                    object.identifierValue = "";
                    if ($util.Long) {
                        let long = new $util.Long(0, 0, true);
                        object.positiveIntValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                    } else
                        object.positiveIntValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                    if ($util.Long) {
                        let long = new $util.Long(0, 0, false);
                        object.negativeIntValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                    } else
                        object.negativeIntValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                    object.doubleValue = 0;
                    if (options.bytes === $String)
                        object.stringValue = "";
                    else {
                        object.stringValue = [];
                        if (options.bytes !== $Array)
                            object.stringValue = $util.newBuffer(object.stringValue);
                    }
                    object.aggregateValue = "";
                }
                if (message.name && message.name.length) {
                    object.name = $Array(message.name.length);
                    for (let j = 0; j < message.name.length; ++j)
                        object.name[j] = $root.google.protobuf.UninterpretedOption.NamePart.toObject(message.name[j], options, _depth + 1);
                }
                if (message.identifierValue != null && $Object.hasOwnProperty.call(message, "identifierValue"))
                    object.identifierValue = message.identifierValue;
                if (message.positiveIntValue != null && $Object.hasOwnProperty.call(message, "positiveIntValue"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.positiveIntValue = typeof message.positiveIntValue === "number" ? $BigInt(message.positiveIntValue) : $util.Long.fromBits(message.positiveIntValue.low >>> 0, message.positiveIntValue.high >>> 0, true).toBigInt();
                    else if (typeof message.positiveIntValue === "number")
                        object.positiveIntValue = options.longs === $String ? $String(message.positiveIntValue) : message.positiveIntValue;
                    else
                        object.positiveIntValue = options.longs === $String ? $util.Long.prototype.toString.call(message.positiveIntValue) : options.longs === $Number ? new $util.LongBits(message.positiveIntValue.low >>> 0, message.positiveIntValue.high >>> 0).toNumber(true) : message.positiveIntValue;
                if (message.negativeIntValue != null && $Object.hasOwnProperty.call(message, "negativeIntValue"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.negativeIntValue = typeof message.negativeIntValue === "number" ? $BigInt(message.negativeIntValue) : $util.Long.fromBits(message.negativeIntValue.low >>> 0, message.negativeIntValue.high >>> 0, false).toBigInt();
                    else if (typeof message.negativeIntValue === "number")
                        object.negativeIntValue = options.longs === $String ? $String(message.negativeIntValue) : message.negativeIntValue;
                    else
                        object.negativeIntValue = options.longs === $String ? $util.Long.prototype.toString.call(message.negativeIntValue) : options.longs === $Number ? new $util.LongBits(message.negativeIntValue.low >>> 0, message.negativeIntValue.high >>> 0).toNumber() : message.negativeIntValue;
                if (message.doubleValue != null && $Object.hasOwnProperty.call(message, "doubleValue"))
                    object.doubleValue = options.json && !$isFinite(message.doubleValue) ? $String(message.doubleValue) : message.doubleValue;
                if (message.stringValue != null && $Object.hasOwnProperty.call(message, "stringValue"))
                    object.stringValue = options.bytes === $String ? $util.base64.encode(message.stringValue, 0, message.stringValue.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.stringValue) : message.stringValue;
                if (message.aggregateValue != null && $Object.hasOwnProperty.call(message, "aggregateValue"))
                    object.aggregateValue = message.aggregateValue;
                return object;
            };

            /**
             * Converts this UninterpretedOption to JSON.
             * @function toJSON
             * @memberof google.protobuf.UninterpretedOption
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            UninterpretedOption.prototype.toJSON = function() {
                return UninterpretedOption.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for UninterpretedOption
             * @function getTypeUrl
             * @memberof google.protobuf.UninterpretedOption
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            UninterpretedOption.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.UninterpretedOption";
            };

            UninterpretedOption.NamePart = (function() {

                /**
                 * Properties of a NamePart.
                 * @typedef {Object} google.protobuf.UninterpretedOption.NamePart.$Properties
                 * @property {string} namePart NamePart namePart
                 * @property {boolean} isExtension NamePart isExtension
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a NamePart.
                 * @memberof google.protobuf.UninterpretedOption
                 * @interface INamePart
                 * @augments google.protobuf.UninterpretedOption.NamePart.$Properties
                 * @deprecated Use google.protobuf.UninterpretedOption.NamePart.$Properties instead.
                 */

                /**
                 * Shape of a NamePart.
                 * @typedef {google.protobuf.UninterpretedOption.NamePart.$Properties} google.protobuf.UninterpretedOption.NamePart.$Shape
                 */

                /**
                 * Constructs a new NamePart.
                 * @memberof google.protobuf.UninterpretedOption
                 * @classdesc Represents a NamePart.
                 * @constructor
                 * @param {google.protobuf.UninterpretedOption.NamePart.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                const NamePart = function (properties) {
                    if (properties)
                        for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * NamePart namePart.
                 * @member {string} namePart
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @instance
                 */
                NamePart.prototype.namePart = "";

                /**
                 * NamePart isExtension.
                 * @member {boolean} isExtension
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @instance
                 */
                NamePart.prototype.isExtension = false;

                /**
                 * Decodes a NamePart message from the specified reader or buffer.
                 * @function decode
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape} NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                NamePart.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    let end, message;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.google.protobuf.UninterpretedOption.NamePart();
                    while (reader.pos < end) {
                        let start = reader.pos;
                        let tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        let wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType !== 2)
                                    break;
                                message.namePart = reader.string();
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                message.isExtension = reader.bool();
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    if (!$Object.hasOwnProperty.call(message, "namePart"))
                        throw $util.ProtocolError("missing required 'namePart'", { instance: message });
                    if (!$Object.hasOwnProperty.call(message, "isExtension"))
                        throw $util.ProtocolError("missing required 'isExtension'", { instance: message });
                    return message;
                };

                /**
                 * Decodes a NamePart message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape} NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                NamePart.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Creates a NamePart message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {google.protobuf.UninterpretedOption.NamePart} NamePart
                 */
                NamePart.fromObject = function (object, _depth) {
                    if (object instanceof $root.google.protobuf.UninterpretedOption.NamePart)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".google.protobuf.UninterpretedOption.NamePart: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let message = new $root.google.protobuf.UninterpretedOption.NamePart();
                    if (object.namePart != null)
                        message.namePart = $String(object.namePart);
                    if (object.isExtension != null)
                        message.isExtension = $Boolean(object.isExtension);
                    return message;
                };

                /**
                 * Creates a plain object from a NamePart message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @static
                 * @param {google.protobuf.UninterpretedOption.NamePart} message NamePart
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                NamePart.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let object = {};
                    if (options.defaults) {
                        object.namePart = "";
                        object.isExtension = false;
                    }
                    if (message.namePart != null && $Object.hasOwnProperty.call(message, "namePart"))
                        object.namePart = message.namePart;
                    if (message.isExtension != null && $Object.hasOwnProperty.call(message, "isExtension"))
                        object.isExtension = message.isExtension;
                    return object;
                };

                /**
                 * Converts this NamePart to JSON.
                 * @function toJSON
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                NamePart.prototype.toJSON = function() {
                    return NamePart.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for NamePart
                 * @function getTypeUrl
                 * @memberof google.protobuf.UninterpretedOption.NamePart
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                NamePart.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/google.protobuf.UninterpretedOption.NamePart";
                };

                return NamePart;
            })();

            return UninterpretedOption;
        })();

        protobuf.SourceCodeInfo = (function() {

            /**
             * Properties of a SourceCodeInfo.
             * @typedef {Object} google.protobuf.SourceCodeInfo.$Properties
             * @property {Array.<google.protobuf.SourceCodeInfo.Location.$Properties>|null} [location] SourceCodeInfo location
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a SourceCodeInfo.
             * @memberof google.protobuf
             * @interface ISourceCodeInfo
             * @augments google.protobuf.SourceCodeInfo.$Properties
             * @deprecated Use google.protobuf.SourceCodeInfo.$Properties instead.
             */

            /**
             * Shape of a SourceCodeInfo.
             * @typedef {google.protobuf.SourceCodeInfo.$Properties} google.protobuf.SourceCodeInfo.$Shape
             */

            /**
             * Constructs a new SourceCodeInfo.
             * @memberof google.protobuf
             * @classdesc Represents a SourceCodeInfo.
             * @constructor
             * @param {google.protobuf.SourceCodeInfo.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            const SourceCodeInfo = function (properties) {
                this.location = [];
                if (properties)
                    for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * SourceCodeInfo location.
             * @member {Array.<google.protobuf.SourceCodeInfo.Location.$Properties>} location
             * @memberof google.protobuf.SourceCodeInfo
             * @instance
             */
            SourceCodeInfo.prototype.location = $util.emptyArray;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.SourceCodeInfo
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape} SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SourceCodeInfo.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                let end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.google.protobuf.SourceCodeInfo();
                while (reader.pos < end) {
                    let start = reader.pos;
                    let tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    let wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            if (!(message.location && message.location.length))
                                message.location = [];
                            message.location.push($root.google.protobuf.SourceCodeInfo.Location.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.SourceCodeInfo
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape} SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SourceCodeInfo.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Creates a SourceCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.SourceCodeInfo
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.SourceCodeInfo} SourceCodeInfo
             */
            SourceCodeInfo.fromObject = function (object, _depth) {
                if (object instanceof $root.google.protobuf.SourceCodeInfo)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".google.protobuf.SourceCodeInfo: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let message = new $root.google.protobuf.SourceCodeInfo();
                if (object.location) {
                    if (!$Array.isArray(object.location))
                        throw $TypeError(".google.protobuf.SourceCodeInfo.location: array expected");
                    message.location = $Array(object.location.length);
                    for (let i = 0; i < object.location.length; ++i) {
                        if (!$util.isObject(object.location[i]))
                            throw $TypeError(".google.protobuf.SourceCodeInfo.location: object expected");
                        message.location[i] = $root.google.protobuf.SourceCodeInfo.Location.fromObject(object.location[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a SourceCodeInfo message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.SourceCodeInfo
             * @static
             * @param {google.protobuf.SourceCodeInfo} message SourceCodeInfo
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            SourceCodeInfo.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.location = [];
                if (message.location && message.location.length) {
                    object.location = $Array(message.location.length);
                    for (let j = 0; j < message.location.length; ++j)
                        object.location[j] = $root.google.protobuf.SourceCodeInfo.Location.toObject(message.location[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this SourceCodeInfo to JSON.
             * @function toJSON
             * @memberof google.protobuf.SourceCodeInfo
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            SourceCodeInfo.prototype.toJSON = function() {
                return SourceCodeInfo.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for SourceCodeInfo
             * @function getTypeUrl
             * @memberof google.protobuf.SourceCodeInfo
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            SourceCodeInfo.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/google.protobuf.SourceCodeInfo";
            };

            SourceCodeInfo.Location = (function() {

                /**
                 * Properties of a Location.
                 * @typedef {Object} google.protobuf.SourceCodeInfo.Location.$Properties
                 * @property {Array.<number>|null} [path] Location path
                 * @property {Array.<number>|null} [span] Location span
                 * @property {string|null} [leadingComments] Location leadingComments
                 * @property {string|null} [trailingComments] Location trailingComments
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a Location.
                 * @memberof google.protobuf.SourceCodeInfo
                 * @interface ILocation
                 * @augments google.protobuf.SourceCodeInfo.Location.$Properties
                 * @deprecated Use google.protobuf.SourceCodeInfo.Location.$Properties instead.
                 */

                /**
                 * Shape of a Location.
                 * @typedef {google.protobuf.SourceCodeInfo.Location.$Properties} google.protobuf.SourceCodeInfo.Location.$Shape
                 */

                /**
                 * Constructs a new Location.
                 * @memberof google.protobuf.SourceCodeInfo
                 * @classdesc Represents a Location.
                 * @constructor
                 * @param {google.protobuf.SourceCodeInfo.Location.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                const Location = function (properties) {
                    this.path = [];
                    this.span = [];
                    if (properties)
                        for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * Location path.
                 * @member {Array.<number>} path
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @instance
                 */
                Location.prototype.path = $util.emptyArray;

                /**
                 * Location span.
                 * @member {Array.<number>} span
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @instance
                 */
                Location.prototype.span = $util.emptyArray;

                /**
                 * Location leadingComments.
                 * @member {string} leadingComments
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @instance
                 */
                Location.prototype.leadingComments = "";

                /**
                 * Location trailingComments.
                 * @member {string} trailingComments
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @instance
                 */
                Location.prototype.trailingComments = "";

                /**
                 * Decodes a Location message from the specified reader or buffer.
                 * @function decode
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape} Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Location.decode = function (reader, length, _end, _depth, _target) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    let end, message;
                    if (length === $undefined)
                        end = reader.len;
                    else {
                        end = reader.pos + length;
                        if (end > reader.len)
                            throw $RangeError("index out of range");
                        length = reader.len;
                        reader.len = end;
                    }
                    message = _target || new $root.google.protobuf.SourceCodeInfo.Location();
                    while (reader.pos < end) {
                        let start = reader.pos;
                        let tag = reader.tag();
                        if (tag === _end) {
                            _end = $undefined;
                            break;
                        }
                        let wireType = tag & 7;
                        switch (tag >>>= 3) {
                        case 1: {
                                if (wireType === 2) {
                                    if (!(message.path && message.path.length))
                                        message.path = [];
                                    reader.int32s(message.path);
                                    continue;
                                }
                                if (wireType !== 0)
                                    break;
                                if (!(message.path && message.path.length))
                                    message.path = [];
                                message.path.push(reader.int32());
                                continue;
                            }
                        case 2: {
                                if (wireType === 2) {
                                    if (!(message.span && message.span.length))
                                        message.span = [];
                                    reader.int32s(message.span);
                                    continue;
                                }
                                if (wireType !== 0)
                                    break;
                                if (!(message.span && message.span.length))
                                    message.span = [];
                                message.span.push(reader.int32());
                                continue;
                            }
                        case 3: {
                                if (wireType !== 2)
                                    break;
                                message.leadingComments = reader.string();
                                continue;
                            }
                        case 4: {
                                if (wireType !== 2)
                                    break;
                                message.trailingComments = reader.string();
                                continue;
                            }
                        }
                        reader.skipType(wireType, _depth, tag);
                        if (!reader.discardUnknown) {
                            $util.makeProp(message, "$unknowns", false);
                            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                        }
                    }
                    if (length !== $undefined) {
                        if (reader.pos !== end)
                            throw $RangeError("index out of range");
                        reader.len = length;
                    }
                    if (_end !== $undefined)
                        throw $Error("missing end group");
                    return message;
                };

                /**
                 * Decodes a Location message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape} Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Location.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Creates a Location message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {google.protobuf.SourceCodeInfo.Location} Location
                 */
                Location.fromObject = function (object, _depth) {
                    if (object instanceof $root.google.protobuf.SourceCodeInfo.Location)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".google.protobuf.SourceCodeInfo.Location: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let message = new $root.google.protobuf.SourceCodeInfo.Location();
                    if (object.path) {
                        if (!$Array.isArray(object.path))
                            throw $TypeError(".google.protobuf.SourceCodeInfo.Location.path: array expected");
                        message.path = $Array(object.path.length);
                        for (let i = 0; i < object.path.length; ++i)
                            message.path[i] = object.path[i] | 0;
                    }
                    if (object.span) {
                        if (!$Array.isArray(object.span))
                            throw $TypeError(".google.protobuf.SourceCodeInfo.Location.span: array expected");
                        message.span = $Array(object.span.length);
                        for (let i = 0; i < object.span.length; ++i)
                            message.span[i] = object.span[i] | 0;
                    }
                    if (object.leadingComments != null)
                        message.leadingComments = $String(object.leadingComments);
                    if (object.trailingComments != null)
                        message.trailingComments = $String(object.trailingComments);
                    return message;
                };

                /**
                 * Creates a plain object from a Location message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @static
                 * @param {google.protobuf.SourceCodeInfo.Location} message Location
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                Location.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    let object = {};
                    if (options.arrays || options.defaults) {
                        object.path = [];
                        object.span = [];
                    }
                    if (options.defaults) {
                        object.leadingComments = "";
                        object.trailingComments = "";
                    }
                    if (message.path && message.path.length) {
                        object.path = $Array(message.path.length);
                        for (let j = 0; j < message.path.length; ++j)
                            object.path[j] = message.path[j];
                    }
                    if (message.span && message.span.length) {
                        object.span = $Array(message.span.length);
                        for (let j = 0; j < message.span.length; ++j)
                            object.span[j] = message.span[j];
                    }
                    if (message.leadingComments != null && $Object.hasOwnProperty.call(message, "leadingComments"))
                        object.leadingComments = message.leadingComments;
                    if (message.trailingComments != null && $Object.hasOwnProperty.call(message, "trailingComments"))
                        object.trailingComments = message.trailingComments;
                    return object;
                };

                /**
                 * Converts this Location to JSON.
                 * @function toJSON
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                Location.prototype.toJSON = function() {
                    return Location.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for Location
                 * @function getTypeUrl
                 * @memberof google.protobuf.SourceCodeInfo.Location
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                Location.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/google.protobuf.SourceCodeInfo.Location";
                };

                return Location;
            })();

            return SourceCodeInfo;
        })();

        return protobuf;
    })();

    return google;
})();

export {
  $root as default
};
