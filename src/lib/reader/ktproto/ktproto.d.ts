import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace org. */
export namespace org {

    /** Namespace jetbrains. */
    namespace jetbrains {

        /** Namespace kotlin. */
        namespace kotlin {

            /** Namespace metadata. */
            namespace metadata {

                /** Namespace jvm. */
                namespace jvm {

                    /**
                     * Properties of a Module.
                     * @deprecated Use org.jetbrains.kotlin.metadata.jvm.Module.$Properties instead.
                     */
                    interface IModule extends org.jetbrains.kotlin.metadata.jvm.Module.$Properties {
                    }

                    /** Represents a Module. */
                    class Module {

                        /**
                         * Constructs a new Module.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: org.jetbrains.kotlin.metadata.jvm.Module.$Properties);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];

                        /** Module packageParts. */
                        packageParts: org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties[];

                        /** Module metadataParts. */
                        metadataParts: org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties[];

                        /** Module jvmPackageName. */
                        jvmPackageName: string[];

                        /** Module stringTable. */
                        stringTable?: (org.jetbrains.kotlin.metadata.StringTable.$Properties|null);

                        /** Module qualifiedNameTable. */
                        qualifiedNameTable?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null);

                        /** Module annotation. */
                        annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                        /** Module optionalAnnotationClass. */
                        optionalAnnotationClass: org.jetbrains.kotlin.metadata.Class.$Properties[];

                        /**
                         * Decodes a Module message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape} Module
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape;

                        /**
                         * Decodes a Module message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape} Module
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.jvm.Module & org.jetbrains.kotlin.metadata.jvm.Module.$Shape;

                        /**
                         * Creates a Module message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns Module
                         */
                        static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.jvm.Module;

                        /**
                         * Creates a plain object from a Module message. Also converts values to other types if specified.
                         * @param message Module
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        static toObject(message: org.jetbrains.kotlin.metadata.jvm.Module, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this Module to JSON.
                         * @returns JSON object
                         */
                        toJSON(): { [k: string]: any };

                        /**
                         * Gets the type url for Module
                         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns The type url
                         */
                        static getTypeUrl(prefix?: string): string;
                    }

                    namespace Module {

                        /** Properties of a Module. */
                        interface $Properties {

                            /** Module packageParts */
                            packageParts?: (org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties[]|null);

                            /** Module metadataParts */
                            metadataParts?: (org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties[]|null);

                            /** Module jvmPackageName */
                            jvmPackageName?: (string[]|null);

                            /** Module stringTable */
                            stringTable?: (org.jetbrains.kotlin.metadata.StringTable.$Properties|null);

                            /** Module qualifiedNameTable */
                            qualifiedNameTable?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null);

                            /** Module annotation */
                            annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                            /** Module optionalAnnotationClass */
                            optionalAnnotationClass?: (org.jetbrains.kotlin.metadata.Class.$Properties[]|null);

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];
                        }

                        /** Shape of a Module. */
                        type $Shape = org.jetbrains.kotlin.metadata.jvm.Module.$Properties;
                    }

                    /**
                     * Properties of a PackageParts.
                     * @deprecated Use org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties instead.
                     */
                    interface IPackageParts extends org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties {
                    }

                    /** Represents a PackageParts. */
                    class PackageParts {

                        /**
                         * Constructs a new PackageParts.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];

                        /** PackageParts packageFqName. */
                        packageFqName: string;

                        /** PackageParts shortClassName. */
                        shortClassName: string[];

                        /** PackageParts multifileFacadeShortNameId. */
                        multifileFacadeShortNameId: number[];

                        /** PackageParts multifileFacadeShortName. */
                        multifileFacadeShortName: string[];

                        /** PackageParts classWithJvmPackageNameShortName. */
                        classWithJvmPackageNameShortName: string[];

                        /** PackageParts classWithJvmPackageNameMultifileFacadeShortNameId. */
                        classWithJvmPackageNameMultifileFacadeShortNameId: number[];

                        /** PackageParts classWithJvmPackageNamePackageId. */
                        classWithJvmPackageNamePackageId: number[];

                        /**
                         * Decodes a PackageParts message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape} PackageParts
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape;

                        /**
                         * Decodes a PackageParts message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape} PackageParts
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.jvm.PackageParts & org.jetbrains.kotlin.metadata.jvm.PackageParts.$Shape;

                        /**
                         * Creates a PackageParts message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns PackageParts
                         */
                        static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.jvm.PackageParts;

                        /**
                         * Creates a plain object from a PackageParts message. Also converts values to other types if specified.
                         * @param message PackageParts
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        static toObject(message: org.jetbrains.kotlin.metadata.jvm.PackageParts, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this PackageParts to JSON.
                         * @returns JSON object
                         */
                        toJSON(): { [k: string]: any };

                        /**
                         * Gets the type url for PackageParts
                         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns The type url
                         */
                        static getTypeUrl(prefix?: string): string;
                    }

                    namespace PackageParts {

                        /** Properties of a PackageParts. */
                        interface $Properties {

                            /** PackageParts packageFqName */
                            packageFqName: string;

                            /** PackageParts shortClassName */
                            shortClassName?: (string[]|null);

                            /** PackageParts multifileFacadeShortNameId */
                            multifileFacadeShortNameId?: (number[]|null);

                            /** PackageParts multifileFacadeShortName */
                            multifileFacadeShortName?: (string[]|null);

                            /** PackageParts classWithJvmPackageNameShortName */
                            classWithJvmPackageNameShortName?: (string[]|null);

                            /** PackageParts classWithJvmPackageNameMultifileFacadeShortNameId */
                            classWithJvmPackageNameMultifileFacadeShortNameId?: (number[]|null);

                            /** PackageParts classWithJvmPackageNamePackageId */
                            classWithJvmPackageNamePackageId?: (number[]|null);

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];
                        }

                        /** Shape of a PackageParts. */
                        type $Shape = org.jetbrains.kotlin.metadata.jvm.PackageParts.$Properties;
                    }
                }

                /**
                 * Properties of a StringTable.
                 * @deprecated Use org.jetbrains.kotlin.metadata.StringTable.$Properties instead.
                 */
                interface IStringTable extends org.jetbrains.kotlin.metadata.StringTable.$Properties {
                }

                /** Represents a StringTable. */
                class StringTable {

                    /**
                     * Constructs a new StringTable.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.StringTable.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** StringTable string. */
                    string: string[];

                    /**
                     * Decodes a StringTable message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape} StringTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape;

                    /**
                     * Decodes a StringTable message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape} StringTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.StringTable & org.jetbrains.kotlin.metadata.StringTable.$Shape;

                    /**
                     * Creates a StringTable message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns StringTable
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.StringTable;

                    /**
                     * Creates a plain object from a StringTable message. Also converts values to other types if specified.
                     * @param message StringTable
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.StringTable, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this StringTable to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for StringTable
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace StringTable {

                    /** Properties of a StringTable. */
                    interface $Properties {

                        /** StringTable string */
                        string?: (string[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a StringTable. */
                    type $Shape = org.jetbrains.kotlin.metadata.StringTable.$Properties;
                }

                /**
                 * Properties of a QualifiedNameTable.
                 * @deprecated Use org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties instead.
                 */
                interface IQualifiedNameTable extends org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties {
                }

                /** Represents a QualifiedNameTable. */
                class QualifiedNameTable {

                    /**
                     * Constructs a new QualifiedNameTable.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** QualifiedNameTable qualifiedName. */
                    qualifiedName: org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties[];

                    /**
                     * Decodes a QualifiedNameTable message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape} QualifiedNameTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape;

                    /**
                     * Decodes a QualifiedNameTable message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape} QualifiedNameTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.QualifiedNameTable & org.jetbrains.kotlin.metadata.QualifiedNameTable.$Shape;

                    /**
                     * Creates a QualifiedNameTable message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns QualifiedNameTable
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.QualifiedNameTable;

                    /**
                     * Creates a plain object from a QualifiedNameTable message. Also converts values to other types if specified.
                     * @param message QualifiedNameTable
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.QualifiedNameTable, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this QualifiedNameTable to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for QualifiedNameTable
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace QualifiedNameTable {

                    /** Properties of a QualifiedNameTable. */
                    interface $Properties {

                        /** QualifiedNameTable qualifiedName */
                        qualifiedName?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a QualifiedNameTable. */
                    type $Shape = org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties;

                    /**
                     * Properties of a QualifiedName.
                     * @deprecated Use org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties instead.
                     */
                    interface IQualifiedName extends org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties {
                    }

                    /** Represents a QualifiedName. */
                    class QualifiedName {

                        /**
                         * Constructs a new QualifiedName.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];

                        /** QualifiedName parentQualifiedName. */
                        parentQualifiedName: number;

                        /** QualifiedName shortName. */
                        shortName: number;

                        /** QualifiedName kind. */
                        kind: org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind;

                        /**
                         * Decodes a QualifiedName message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape} QualifiedName
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape;

                        /**
                         * Decodes a QualifiedName message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape} QualifiedName
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName & org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Shape;

                        /**
                         * Creates a QualifiedName message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns QualifiedName
                         */
                        static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName;

                        /**
                         * Creates a plain object from a QualifiedName message. Also converts values to other types if specified.
                         * @param message QualifiedName
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        static toObject(message: org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this QualifiedName to JSON.
                         * @returns JSON object
                         */
                        toJSON(): { [k: string]: any };

                        /**
                         * Gets the type url for QualifiedName
                         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns The type url
                         */
                        static getTypeUrl(prefix?: string): string;
                    }

                    namespace QualifiedName {

                        /** Properties of a QualifiedName. */
                        interface $Properties {

                            /** QualifiedName parentQualifiedName */
                            parentQualifiedName?: (number|null);

                            /** QualifiedName shortName */
                            shortName: number;

                            /** QualifiedName kind */
                            kind?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.Kind|null);

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];
                        }

                        /** Shape of a QualifiedName. */
                        type $Shape = org.jetbrains.kotlin.metadata.QualifiedNameTable.QualifiedName.$Properties;

                        /** Kind enum. */
                        enum Kind {

                            /** CLASS value */
                            CLASS = 0,

                            /** PACKAGE value */
                            PACKAGE = 1,

                            /** LOCAL value */
                            LOCAL = 2
                        }
                    }
                }

                /**
                 * Properties of an Annotation.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.$Properties instead.
                 */
                interface IAnnotation extends org.jetbrains.kotlin.metadata.Annotation.$Properties {
                }

                /** Represents an Annotation. */
                class Annotation {

                    /**
                     * Constructs a new Annotation.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Annotation.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Annotation id. */
                    id: number;

                    /** Annotation argument. */
                    argument: org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties[];

                    /**
                     * Decodes an Annotation message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape} Annotation
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape;

                    /**
                     * Decodes an Annotation message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape} Annotation
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Annotation & org.jetbrains.kotlin.metadata.Annotation.$Shape;

                    /**
                     * Creates an Annotation message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Annotation
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Annotation;

                    /**
                     * Creates a plain object from an Annotation message. Also converts values to other types if specified.
                     * @param message Annotation
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Annotation, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Annotation to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Annotation
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Annotation {

                    /** Properties of an Annotation. */
                    interface $Properties {

                        /** Annotation id */
                        id: number;

                        /** Annotation argument */
                        argument?: (org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of an Annotation. */
                    type $Shape = org.jetbrains.kotlin.metadata.Annotation.$Properties;

                    /**
                     * Properties of an Argument.
                     * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties instead.
                     */
                    interface IArgument extends org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties {
                    }

                    /** Represents an Argument. */
                    class Argument {

                        /**
                         * Constructs a new Argument.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];

                        /** Argument nameId. */
                        nameId: number;

                        /** Argument value. */
                        value: org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties;

                        /**
                         * Decodes an Argument message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape;

                        /**
                         * Decodes an Argument message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Annotation.Argument & org.jetbrains.kotlin.metadata.Annotation.Argument.$Shape;

                        /**
                         * Creates an Argument message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns Argument
                         */
                        static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Annotation.Argument;

                        /**
                         * Creates a plain object from an Argument message. Also converts values to other types if specified.
                         * @param message Argument
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        static toObject(message: org.jetbrains.kotlin.metadata.Annotation.Argument, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this Argument to JSON.
                         * @returns JSON object
                         */
                        toJSON(): { [k: string]: any };

                        /**
                         * Gets the type url for Argument
                         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns The type url
                         */
                        static getTypeUrl(prefix?: string): string;
                    }

                    namespace Argument {

                        /** Properties of an Argument. */
                        interface $Properties {

                            /** Argument nameId */
                            nameId: number;

                            /** Argument value */
                            value: org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties;

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];
                        }

                        /** Shape of an Argument. */
                        type $Shape = org.jetbrains.kotlin.metadata.Annotation.Argument.$Properties;

                        /**
                         * Properties of a Value.
                         * @deprecated Use org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties instead.
                         */
                        interface IValue extends org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties {
                        }

                        /** Represents a Value. */
                        class Value {

                            /**
                             * Constructs a new Value.
                             * @param [properties] Properties to set
                             */
                            constructor(properties?: org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties);

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];

                            /** Value type. */
                            type: org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type;

                            /** Value intValue. */
                            intValue: (number|Long);

                            /** Value floatValue. */
                            floatValue: number;

                            /** Value doubleValue. */
                            doubleValue: number;

                            /** Value stringValue. */
                            stringValue: number;

                            /** Value classId. */
                            classId: number;

                            /** Value enumValueId. */
                            enumValueId: number;

                            /** Value annotation. */
                            annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties|null);

                            /** Value arrayElement. */
                            arrayElement: org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties[];

                            /** Value arrayDimensionCount. */
                            arrayDimensionCount: number;

                            /** Value flags. */
                            flags: number;

                            /**
                             * Decodes a Value message from the specified reader or buffer.
                             * @param reader Reader or buffer to decode from
                             * @param [length] Message length if known beforehand
                             * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape} Value
                             * @throws {Error} If the payload is not a reader or valid buffer
                             * @throws {$protobuf.util.ProtocolError} If required fields are missing
                             */
                            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape;

                            /**
                             * Decodes a Value message from the specified reader or buffer, length delimited.
                             * @param reader Reader or buffer to decode from
                             * @returns {org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape} Value
                             * @throws {Error} If the payload is not a reader or valid buffer
                             * @throws {$protobuf.util.ProtocolError} If required fields are missing
                             */
                            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Annotation.Argument.Value & org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Shape;

                            /**
                             * Creates a Value message from a plain object. Also converts values to their respective internal types.
                             * @param object Plain object
                             * @returns Value
                             */
                            static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Annotation.Argument.Value;

                            /**
                             * Creates a plain object from a Value message. Also converts values to other types if specified.
                             * @param message Value
                             * @param [options] Conversion options
                             * @returns Plain object
                             */
                            static toObject(message: org.jetbrains.kotlin.metadata.Annotation.Argument.Value, options?: $protobuf.IConversionOptions): { [k: string]: any };

                            /**
                             * Converts this Value to JSON.
                             * @returns JSON object
                             */
                            toJSON(): { [k: string]: any };

                            /**
                             * Gets the type url for Value
                             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                             * @returns The type url
                             */
                            static getTypeUrl(prefix?: string): string;
                        }

                        namespace Value {

                            /** Properties of a Value. */
                            interface $Properties {

                                /** Value type */
                                type?: (org.jetbrains.kotlin.metadata.Annotation.Argument.Value.Type|null);

                                /** Value intValue */
                                intValue?: (number|Long|null);

                                /** Value floatValue */
                                floatValue?: (number|null);

                                /** Value doubleValue */
                                doubleValue?: (number|null);

                                /** Value stringValue */
                                stringValue?: (number|null);

                                /** Value classId */
                                classId?: (number|null);

                                /** Value enumValueId */
                                enumValueId?: (number|null);

                                /** Value annotation */
                                annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties|null);

                                /** Value arrayElement */
                                arrayElement?: (org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties[]|null);

                                /** Value arrayDimensionCount */
                                arrayDimensionCount?: (number|null);

                                /** Value flags */
                                flags?: (number|null);

                                /** Unknown fields preserved while decoding when enabled */
                                $unknowns?: Uint8Array[];
                            }

                            /** Shape of a Value. */
                            type $Shape = org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties;

                            /** Type enum. */
                            enum Type {

                                /** BYTE value */
                                BYTE = 0,

                                /** CHAR value */
                                CHAR = 1,

                                /** SHORT value */
                                SHORT = 2,

                                /** INT value */
                                INT = 3,

                                /** LONG value */
                                LONG = 4,

                                /** FLOAT value */
                                FLOAT = 5,

                                /** DOUBLE value */
                                DOUBLE = 6,

                                /** BOOLEAN value */
                                BOOLEAN = 7,

                                /** STRING value */
                                STRING = 8,

                                /** CLASS value */
                                CLASS = 9,

                                /** ENUM value */
                                ENUM = 10,

                                /** ANNOTATION value */
                                ANNOTATION = 11,

                                /** ARRAY value */
                                ARRAY = 12
                            }
                        }
                    }
                }

                /**
                 * Properties of a Type.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Type.$Properties instead.
                 */
                interface IType extends org.jetbrains.kotlin.metadata.Type.$Properties {
                }

                /** Represents a Type. */
                class Type {

                    /**
                     * Constructs a new Type.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Type.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Type argument. */
                    argument: org.jetbrains.kotlin.metadata.Type.Argument.$Properties[];

                    /** Type nullable. */
                    nullable: boolean;

                    /** Type flexibleTypeCapabilitiesId. */
                    flexibleTypeCapabilitiesId: number;

                    /** Type flexibleUpperBound. */
                    flexibleUpperBound?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Type flexibleUpperBoundId. */
                    flexibleUpperBoundId: number;

                    /** Type className. */
                    className: number;

                    /** Type typeParameter. */
                    typeParameter: number;

                    /** Type typeParameterName. */
                    typeParameterName: number;

                    /** Type typeAliasName. */
                    typeAliasName: number;

                    /** Type outerType. */
                    outerType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Type outerTypeId. */
                    outerTypeId: number;

                    /** Type abbreviatedType. */
                    abbreviatedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Type abbreviatedTypeId. */
                    abbreviatedTypeId: number;

                    /** Type richError. */
                    richError: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** Type richErrorId. */
                    richErrorId: number[];

                    /** Type unionTypeAnnotation. */
                    unionTypeAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Type unionAbbreviatedType. */
                    unionAbbreviatedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Type unionAbbreviatedTypeId. */
                    unionAbbreviatedTypeId: number;

                    /** Type flags. */
                    flags: number;

                    /** Type annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes a Type message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape} Type
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape;

                    /**
                     * Decodes a Type message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape} Type
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Type & org.jetbrains.kotlin.metadata.Type.$Shape;

                    /**
                     * Creates a Type message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Type
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Type;

                    /**
                     * Creates a plain object from a Type message. Also converts values to other types if specified.
                     * @param message Type
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Type, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Type to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Type
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Type {

                    /** Properties of a Type. */
                    interface $Properties {

                        /** Type argument */
                        argument?: (org.jetbrains.kotlin.metadata.Type.Argument.$Properties[]|null);

                        /** Type nullable */
                        nullable?: (boolean|null);

                        /** Type flexibleTypeCapabilitiesId */
                        flexibleTypeCapabilitiesId?: (number|null);

                        /** Type flexibleUpperBound */
                        flexibleUpperBound?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Type flexibleUpperBoundId */
                        flexibleUpperBoundId?: (number|null);

                        /** Type className */
                        className?: (number|null);

                        /** Type typeParameter */
                        typeParameter?: (number|null);

                        /** Type typeParameterName */
                        typeParameterName?: (number|null);

                        /** Type typeAliasName */
                        typeAliasName?: (number|null);

                        /** Type outerType */
                        outerType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Type outerTypeId */
                        outerTypeId?: (number|null);

                        /** Type abbreviatedType */
                        abbreviatedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Type abbreviatedTypeId */
                        abbreviatedTypeId?: (number|null);

                        /** Type richError */
                        richError?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** Type richErrorId */
                        richErrorId?: (number[]|null);

                        /** Type unionTypeAnnotation */
                        unionTypeAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Type unionAbbreviatedType */
                        unionAbbreviatedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Type unionAbbreviatedTypeId */
                        unionAbbreviatedTypeId?: (number|null);

                        /** Type flags */
                        flags?: (number|null);

                        /** Type annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Type. */
                    type $Shape = org.jetbrains.kotlin.metadata.Type.$Properties;

                    /**
                     * Properties of an Argument.
                     * @deprecated Use org.jetbrains.kotlin.metadata.Type.Argument.$Properties instead.
                     */
                    interface IArgument extends org.jetbrains.kotlin.metadata.Type.Argument.$Properties {
                    }

                    /** Represents an Argument. */
                    class Argument {

                        /**
                         * Constructs a new Argument.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: org.jetbrains.kotlin.metadata.Type.Argument.$Properties);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];

                        /** Argument projection. */
                        projection: org.jetbrains.kotlin.metadata.Type.Argument.Projection;

                        /** Argument type. */
                        type?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Argument typeId. */
                        typeId: number;

                        /**
                         * Decodes an Argument message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns {org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape;

                        /**
                         * Decodes an Argument message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns {org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape} Argument
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Type.Argument & org.jetbrains.kotlin.metadata.Type.Argument.$Shape;

                        /**
                         * Creates an Argument message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns Argument
                         */
                        static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Type.Argument;

                        /**
                         * Creates a plain object from an Argument message. Also converts values to other types if specified.
                         * @param message Argument
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        static toObject(message: org.jetbrains.kotlin.metadata.Type.Argument, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this Argument to JSON.
                         * @returns JSON object
                         */
                        toJSON(): { [k: string]: any };

                        /**
                         * Gets the type url for Argument
                         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                         * @returns The type url
                         */
                        static getTypeUrl(prefix?: string): string;
                    }

                    namespace Argument {

                        /** Properties of an Argument. */
                        interface $Properties {

                            /** Argument projection */
                            projection?: (org.jetbrains.kotlin.metadata.Type.Argument.Projection|null);

                            /** Argument type */
                            type?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                            /** Argument typeId */
                            typeId?: (number|null);

                            /** Unknown fields preserved while decoding when enabled */
                            $unknowns?: Uint8Array[];
                        }

                        /** Shape of an Argument. */
                        type $Shape = org.jetbrains.kotlin.metadata.Type.Argument.$Properties;

                        /** Projection enum. */
                        enum Projection {

                            /** IN value */
                            IN = 0,

                            /** OUT value */
                            OUT = 1,

                            /** INV value */
                            INV = 2,

                            /** STAR value */
                            STAR = 3
                        }
                    }
                }

                /**
                 * Properties of a TypeParameter.
                 * @deprecated Use org.jetbrains.kotlin.metadata.TypeParameter.$Properties instead.
                 */
                interface ITypeParameter extends org.jetbrains.kotlin.metadata.TypeParameter.$Properties {
                }

                /** Represents a TypeParameter. */
                class TypeParameter {

                    /**
                     * Constructs a new TypeParameter.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.TypeParameter.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** TypeParameter id. */
                    id: number;

                    /** TypeParameter name. */
                    name: number;

                    /** TypeParameter reified. */
                    reified: boolean;

                    /** TypeParameter variance. */
                    variance: org.jetbrains.kotlin.metadata.TypeParameter.Variance;

                    /** TypeParameter upperBound. */
                    upperBound: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** TypeParameter upperBoundId. */
                    upperBoundId: number[];

                    /** TypeParameter annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes a TypeParameter message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape} TypeParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape;

                    /**
                     * Decodes a TypeParameter message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape} TypeParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.TypeParameter & org.jetbrains.kotlin.metadata.TypeParameter.$Shape;

                    /**
                     * Creates a TypeParameter message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns TypeParameter
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.TypeParameter;

                    /**
                     * Creates a plain object from a TypeParameter message. Also converts values to other types if specified.
                     * @param message TypeParameter
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.TypeParameter, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this TypeParameter to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for TypeParameter
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace TypeParameter {

                    /** Properties of a TypeParameter. */
                    interface $Properties {

                        /** TypeParameter id */
                        id: number;

                        /** TypeParameter name */
                        name: number;

                        /** TypeParameter reified */
                        reified?: (boolean|null);

                        /** TypeParameter variance */
                        variance?: (org.jetbrains.kotlin.metadata.TypeParameter.Variance|null);

                        /** TypeParameter upperBound */
                        upperBound?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** TypeParameter upperBoundId */
                        upperBoundId?: (number[]|null);

                        /** TypeParameter annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a TypeParameter. */
                    type $Shape = org.jetbrains.kotlin.metadata.TypeParameter.$Properties;

                    /** Variance enum. */
                    enum Variance {

                        /** IN value */
                        IN = 0,

                        /** OUT value */
                        OUT = 1,

                        /** INV value */
                        INV = 2
                    }
                }

                /**
                 * Properties of a Class.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Class.$Properties instead.
                 */
                interface IClass extends org.jetbrains.kotlin.metadata.Class.$Properties {
                }

                /** Represents a Class. */
                class Class {

                    /**
                     * Constructs a new Class.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Class.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Class flags. */
                    flags: number;

                    /** Class fqName. */
                    fqName: number;

                    /** Class companionObjectName. */
                    companionObjectName: number;

                    /** Class typeParameter. */
                    typeParameter: org.jetbrains.kotlin.metadata.TypeParameter.$Properties[];

                    /** Class supertype. */
                    supertype: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** Class supertypeId. */
                    supertypeId: number[];

                    /** Class nestedClassName. */
                    nestedClassName: number[];

                    /** Class contextReceiverType. */
                    contextReceiverType: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** Class contextReceiverTypeId. */
                    contextReceiverTypeId: number[];

                    /** Class _constructor. */
                    _constructor: org.jetbrains.kotlin.metadata.Constructor.$Properties[];

                    /** Class function. */
                    function: org.jetbrains.kotlin.metadata.Function.$Properties[];

                    /** Class property. */
                    property: org.jetbrains.kotlin.metadata.Property.$Properties[];

                    /** Class typeAlias. */
                    typeAlias: org.jetbrains.kotlin.metadata.TypeAlias.$Properties[];

                    /** Class enumEntry. */
                    enumEntry: org.jetbrains.kotlin.metadata.EnumEntry.$Properties[];

                    /** Class sealedSubclassFqName. */
                    sealedSubclassFqName: number[];

                    /** Class inlineClassUnderlyingPropertyName. */
                    inlineClassUnderlyingPropertyName: number;

                    /** Class inlineClassUnderlyingType. */
                    inlineClassUnderlyingType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Class inlineClassUnderlyingTypeId. */
                    inlineClassUnderlyingTypeId: number;

                    /** Class annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Class typeTable. */
                    typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                    /** Class versionRequirement. */
                    versionRequirement: number[];

                    /** Class versionRequirementTable. */
                    versionRequirementTable?: (org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null);

                    /** Class compilerPluginData. */
                    compilerPluginData: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[];

                    /**
                     * Decodes a Class message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape} Class
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape;

                    /**
                     * Decodes a Class message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape} Class
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Class & org.jetbrains.kotlin.metadata.Class.$Shape;

                    /**
                     * Creates a Class message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Class
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Class;

                    /**
                     * Creates a plain object from a Class message. Also converts values to other types if specified.
                     * @param message Class
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Class, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Class to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Class
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Class {

                    /** Properties of a Class. */
                    interface $Properties {

                        /** Class flags */
                        flags?: (number|null);

                        /** Class fqName */
                        fqName: number;

                        /** Class companionObjectName */
                        companionObjectName?: (number|null);

                        /** Class typeParameter */
                        typeParameter?: (org.jetbrains.kotlin.metadata.TypeParameter.$Properties[]|null);

                        /** Class supertype */
                        supertype?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** Class supertypeId */
                        supertypeId?: (number[]|null);

                        /** Class nestedClassName */
                        nestedClassName?: (number[]|null);

                        /** Class contextReceiverType */
                        contextReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** Class contextReceiverTypeId */
                        contextReceiverTypeId?: (number[]|null);

                        /** Class _constructor */
                        _constructor?: (org.jetbrains.kotlin.metadata.Constructor.$Properties[]|null);

                        /** Class function */
                        "function"?: (org.jetbrains.kotlin.metadata.Function.$Properties[]|null);

                        /** Class property */
                        property?: (org.jetbrains.kotlin.metadata.Property.$Properties[]|null);

                        /** Class typeAlias */
                        typeAlias?: (org.jetbrains.kotlin.metadata.TypeAlias.$Properties[]|null);

                        /** Class enumEntry */
                        enumEntry?: (org.jetbrains.kotlin.metadata.EnumEntry.$Properties[]|null);

                        /** Class sealedSubclassFqName */
                        sealedSubclassFqName?: (number[]|null);

                        /** Class inlineClassUnderlyingPropertyName */
                        inlineClassUnderlyingPropertyName?: (number|null);

                        /** Class inlineClassUnderlyingType */
                        inlineClassUnderlyingType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Class inlineClassUnderlyingTypeId */
                        inlineClassUnderlyingTypeId?: (number|null);

                        /** Class annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Class typeTable */
                        typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                        /** Class versionRequirement */
                        versionRequirement?: (number[]|null);

                        /** Class versionRequirementTable */
                        versionRequirementTable?: (org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null);

                        /** Class compilerPluginData */
                        compilerPluginData?: (org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Class. */
                    type $Shape = org.jetbrains.kotlin.metadata.Class.$Properties;

                    /** Kind enum. */
                    enum Kind {

                        /** CLASS value */
                        CLASS = 0,

                        /** INTERFACE value */
                        INTERFACE = 1,

                        /** ENUM_CLASS value */
                        ENUM_CLASS = 2,

                        /** ENUM_ENTRY value */
                        ENUM_ENTRY = 3,

                        /** ANNOTATION_CLASS value */
                        ANNOTATION_CLASS = 4,

                        /** OBJECT value */
                        OBJECT = 5,

                        /** COMPANION_OBJECT value */
                        COMPANION_OBJECT = 6
                    }
                }

                /**
                 * Properties of a Package.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Package.$Properties instead.
                 */
                interface IPackage extends org.jetbrains.kotlin.metadata.Package.$Properties {
                }

                /** Represents a Package. */
                class Package {

                    /**
                     * Constructs a new Package.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Package.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Package function. */
                    function: org.jetbrains.kotlin.metadata.Function.$Properties[];

                    /** Package property. */
                    property: org.jetbrains.kotlin.metadata.Property.$Properties[];

                    /** Package typeAlias. */
                    typeAlias: org.jetbrains.kotlin.metadata.TypeAlias.$Properties[];

                    /** Package typeTable. */
                    typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                    /** Package versionRequirementTable. */
                    versionRequirementTable?: (org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null);

                    /**
                     * Decodes a Package message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape} Package
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape;

                    /**
                     * Decodes a Package message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape} Package
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Package & org.jetbrains.kotlin.metadata.Package.$Shape;

                    /**
                     * Creates a Package message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Package
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Package;

                    /**
                     * Creates a plain object from a Package message. Also converts values to other types if specified.
                     * @param message Package
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Package, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Package to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Package
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Package {

                    /** Properties of a Package. */
                    interface $Properties {

                        /** Package function */
                        "function"?: (org.jetbrains.kotlin.metadata.Function.$Properties[]|null);

                        /** Package property */
                        property?: (org.jetbrains.kotlin.metadata.Property.$Properties[]|null);

                        /** Package typeAlias */
                        typeAlias?: (org.jetbrains.kotlin.metadata.TypeAlias.$Properties[]|null);

                        /** Package typeTable */
                        typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                        /** Package versionRequirementTable */
                        versionRequirementTable?: (org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Package. */
                    type $Shape = org.jetbrains.kotlin.metadata.Package.$Properties;
                }

                /**
                 * Properties of a TypeTable.
                 * @deprecated Use org.jetbrains.kotlin.metadata.TypeTable.$Properties instead.
                 */
                interface ITypeTable extends org.jetbrains.kotlin.metadata.TypeTable.$Properties {
                }

                /** Represents a TypeTable. */
                class TypeTable {

                    /**
                     * Constructs a new TypeTable.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.TypeTable.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** TypeTable type. */
                    type: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** TypeTable firstNullable. */
                    firstNullable: number;

                    /**
                     * Decodes a TypeTable message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape} TypeTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape;

                    /**
                     * Decodes a TypeTable message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape} TypeTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.TypeTable & org.jetbrains.kotlin.metadata.TypeTable.$Shape;

                    /**
                     * Creates a TypeTable message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns TypeTable
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.TypeTable;

                    /**
                     * Creates a plain object from a TypeTable message. Also converts values to other types if specified.
                     * @param message TypeTable
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.TypeTable, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this TypeTable to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for TypeTable
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace TypeTable {

                    /** Properties of a TypeTable. */
                    interface $Properties {

                        /** TypeTable type */
                        type?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** TypeTable firstNullable */
                        firstNullable?: (number|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a TypeTable. */
                    type $Shape = org.jetbrains.kotlin.metadata.TypeTable.$Properties;
                }

                /**
                 * Properties of a Constructor.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Constructor.$Properties instead.
                 */
                interface IConstructor extends org.jetbrains.kotlin.metadata.Constructor.$Properties {
                }

                /** Represents a Constructor. */
                class Constructor {

                    /**
                     * Constructs a new Constructor.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Constructor.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Constructor flags. */
                    flags: number;

                    /** Constructor valueParameter. */
                    valueParameter: org.jetbrains.kotlin.metadata.ValueParameter.$Properties[];

                    /** Constructor versionRequirement. */
                    versionRequirement: number[];

                    /** Constructor compilerPluginData. */
                    compilerPluginData: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[];

                    /** Constructor annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes a Constructor message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape} Constructor
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape;

                    /**
                     * Decodes a Constructor message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape} Constructor
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Constructor & org.jetbrains.kotlin.metadata.Constructor.$Shape;

                    /**
                     * Creates a Constructor message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Constructor
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Constructor;

                    /**
                     * Creates a plain object from a Constructor message. Also converts values to other types if specified.
                     * @param message Constructor
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Constructor, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Constructor to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Constructor
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Constructor {

                    /** Properties of a Constructor. */
                    interface $Properties {

                        /** Constructor flags */
                        flags?: (number|null);

                        /** Constructor valueParameter */
                        valueParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties[]|null);

                        /** Constructor versionRequirement */
                        versionRequirement?: (number[]|null);

                        /** Constructor compilerPluginData */
                        compilerPluginData?: (org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[]|null);

                        /** Constructor annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Constructor. */
                    type $Shape = org.jetbrains.kotlin.metadata.Constructor.$Properties;
                }

                /**
                 * Properties of a Function.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Function.$Properties instead.
                 */
                interface IFunction extends org.jetbrains.kotlin.metadata.Function.$Properties {
                }

                /** Represents a Function. */
                class Function {

                    /**
                     * Constructs a new Function.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Function.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Function flags. */
                    flags: number;

                    /** Function oldFlags. */
                    oldFlags: number;

                    /** Function name. */
                    name: number;

                    /** Function returnType. */
                    returnType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Function returnTypeId. */
                    returnTypeId: number;

                    /** Function typeParameter. */
                    typeParameter: org.jetbrains.kotlin.metadata.TypeParameter.$Properties[];

                    /** Function receiverType. */
                    receiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Function receiverTypeId. */
                    receiverTypeId: number;

                    /** Function companionExtensionReceiverType. */
                    companionExtensionReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Function companionExtensionReceiverTypeId. */
                    companionExtensionReceiverTypeId: number;

                    /** Function contextReceiverType. */
                    contextReceiverType: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** Function contextReceiverTypeId. */
                    contextReceiverTypeId: number[];

                    /** Function contextParameter. */
                    contextParameter: org.jetbrains.kotlin.metadata.ValueParameter.$Properties[];

                    /** Function valueParameter. */
                    valueParameter: org.jetbrains.kotlin.metadata.ValueParameter.$Properties[];

                    /** Function typeTable. */
                    typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                    /** Function versionRequirement. */
                    versionRequirement: number[];

                    /** Function contract. */
                    contract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                    /** Function compilerPluginData. */
                    compilerPluginData: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[];

                    /** Function annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Function extensionReceiverAnnotation. */
                    extensionReceiverAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes a Function message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape} Function
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape;

                    /**
                     * Decodes a Function message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape} Function
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Function & org.jetbrains.kotlin.metadata.Function.$Shape;

                    /**
                     * Creates a Function message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Function
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Function;

                    /**
                     * Creates a plain object from a Function message. Also converts values to other types if specified.
                     * @param message Function
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Function, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Function to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Function
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Function {

                    /** Properties of a Function. */
                    interface $Properties {

                        /** Function flags */
                        flags?: (number|null);

                        /** Function oldFlags */
                        oldFlags?: (number|null);

                        /** Function name */
                        name: number;

                        /** Function returnType */
                        returnType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Function returnTypeId */
                        returnTypeId?: (number|null);

                        /** Function typeParameter */
                        typeParameter?: (org.jetbrains.kotlin.metadata.TypeParameter.$Properties[]|null);

                        /** Function receiverType */
                        receiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Function receiverTypeId */
                        receiverTypeId?: (number|null);

                        /** Function companionExtensionReceiverType */
                        companionExtensionReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Function companionExtensionReceiverTypeId */
                        companionExtensionReceiverTypeId?: (number|null);

                        /** Function contextReceiverType */
                        contextReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** Function contextReceiverTypeId */
                        contextReceiverTypeId?: (number[]|null);

                        /** Function contextParameter */
                        contextParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties[]|null);

                        /** Function valueParameter */
                        valueParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties[]|null);

                        /** Function typeTable */
                        typeTable?: (org.jetbrains.kotlin.metadata.TypeTable.$Properties|null);

                        /** Function versionRequirement */
                        versionRequirement?: (number[]|null);

                        /** Function contract */
                        contract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                        /** Function compilerPluginData */
                        compilerPluginData?: (org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[]|null);

                        /** Function annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Function extensionReceiverAnnotation */
                        extensionReceiverAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Function. */
                    type $Shape = org.jetbrains.kotlin.metadata.Function.$Properties;
                }

                /**
                 * Properties of a Property.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Property.$Properties instead.
                 */
                interface IProperty extends org.jetbrains.kotlin.metadata.Property.$Properties {
                }

                /** Represents a Property. */
                class Property {

                    /**
                     * Constructs a new Property.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Property.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Property flags. */
                    flags: number;

                    /** Property oldFlags. */
                    oldFlags: number;

                    /** Property name. */
                    name: number;

                    /** Property returnType. */
                    returnType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Property returnTypeId. */
                    returnTypeId: number;

                    /** Property typeParameter. */
                    typeParameter: org.jetbrains.kotlin.metadata.TypeParameter.$Properties[];

                    /** Property receiverType. */
                    receiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Property receiverTypeId. */
                    receiverTypeId: number;

                    /** Property companionExtensionReceiverType. */
                    companionExtensionReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Property companionExtensionReceiverTypeId. */
                    companionExtensionReceiverTypeId: number;

                    /** Property contextReceiverType. */
                    contextReceiverType: org.jetbrains.kotlin.metadata.Type.$Properties[];

                    /** Property contextReceiverTypeId. */
                    contextReceiverTypeId: number[];

                    /** Property contextParameter. */
                    contextParameter: org.jetbrains.kotlin.metadata.ValueParameter.$Properties[];

                    /** Property setterValueParameter. */
                    setterValueParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties|null);

                    /** Property getterFlags. */
                    getterFlags: number;

                    /** Property setterFlags. */
                    setterFlags: number;

                    /** Property versionRequirement. */
                    versionRequirement: number[];

                    /** Property compilerPluginData. */
                    compilerPluginData: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[];

                    /** Property annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property getterAnnotation. */
                    getterAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property setterAnnotation. */
                    setterAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property extensionReceiverAnnotation. */
                    extensionReceiverAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property backingFieldAnnotation. */
                    backingFieldAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property delegateFieldAnnotation. */
                    delegateFieldAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** Property getterContract. */
                    getterContract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                    /** Property setterContract. */
                    setterContract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                    /**
                     * Decodes a Property message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape} Property
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape;

                    /**
                     * Decodes a Property message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape} Property
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Property & org.jetbrains.kotlin.metadata.Property.$Shape;

                    /**
                     * Creates a Property message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Property
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Property;

                    /**
                     * Creates a plain object from a Property message. Also converts values to other types if specified.
                     * @param message Property
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Property, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Property to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Property
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Property {

                    /** Properties of a Property. */
                    interface $Properties {

                        /** Property flags */
                        flags?: (number|null);

                        /** Property oldFlags */
                        oldFlags?: (number|null);

                        /** Property name */
                        name: number;

                        /** Property returnType */
                        returnType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Property returnTypeId */
                        returnTypeId?: (number|null);

                        /** Property typeParameter */
                        typeParameter?: (org.jetbrains.kotlin.metadata.TypeParameter.$Properties[]|null);

                        /** Property receiverType */
                        receiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Property receiverTypeId */
                        receiverTypeId?: (number|null);

                        /** Property companionExtensionReceiverType */
                        companionExtensionReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Property companionExtensionReceiverTypeId */
                        companionExtensionReceiverTypeId?: (number|null);

                        /** Property contextReceiverType */
                        contextReceiverType?: (org.jetbrains.kotlin.metadata.Type.$Properties[]|null);

                        /** Property contextReceiverTypeId */
                        contextReceiverTypeId?: (number[]|null);

                        /** Property contextParameter */
                        contextParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties[]|null);

                        /** Property setterValueParameter */
                        setterValueParameter?: (org.jetbrains.kotlin.metadata.ValueParameter.$Properties|null);

                        /** Property getterFlags */
                        getterFlags?: (number|null);

                        /** Property setterFlags */
                        setterFlags?: (number|null);

                        /** Property versionRequirement */
                        versionRequirement?: (number[]|null);

                        /** Property compilerPluginData */
                        compilerPluginData?: (org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[]|null);

                        /** Property annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property getterAnnotation */
                        getterAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property setterAnnotation */
                        setterAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property extensionReceiverAnnotation */
                        extensionReceiverAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property backingFieldAnnotation */
                        backingFieldAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property delegateFieldAnnotation */
                        delegateFieldAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Property getterContract */
                        getterContract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                        /** Property setterContract */
                        setterContract?: (org.jetbrains.kotlin.metadata.Contract.$Properties|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Property. */
                    type $Shape = org.jetbrains.kotlin.metadata.Property.$Properties;
                }

                /**
                 * Properties of a ValueParameter.
                 * @deprecated Use org.jetbrains.kotlin.metadata.ValueParameter.$Properties instead.
                 */
                interface IValueParameter extends org.jetbrains.kotlin.metadata.ValueParameter.$Properties {
                }

                /** Represents a ValueParameter. */
                class ValueParameter {

                    /**
                     * Constructs a new ValueParameter.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.ValueParameter.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** ValueParameter flags. */
                    flags: number;

                    /** ValueParameter name. */
                    name: number;

                    /** ValueParameter type. */
                    type?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** ValueParameter typeId. */
                    typeId: number;

                    /** ValueParameter varargElementType. */
                    varargElementType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** ValueParameter varargElementTypeId. */
                    varargElementTypeId: number;

                    /** ValueParameter annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** ValueParameter annotationParameterDefaultValue. */
                    annotationParameterDefaultValue?: (org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties|null);

                    /** ValueParameter equalityBoundType. */
                    equalityBoundType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** ValueParameter equalityBoundTypeId. */
                    equalityBoundTypeId: number;

                    /**
                     * Decodes a ValueParameter message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape} ValueParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape;

                    /**
                     * Decodes a ValueParameter message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape} ValueParameter
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.ValueParameter & org.jetbrains.kotlin.metadata.ValueParameter.$Shape;

                    /**
                     * Creates a ValueParameter message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ValueParameter
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.ValueParameter;

                    /**
                     * Creates a plain object from a ValueParameter message. Also converts values to other types if specified.
                     * @param message ValueParameter
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.ValueParameter, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ValueParameter to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for ValueParameter
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace ValueParameter {

                    /** Properties of a ValueParameter. */
                    interface $Properties {

                        /** ValueParameter flags */
                        flags?: (number|null);

                        /** ValueParameter name */
                        name: number;

                        /** ValueParameter type */
                        type?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** ValueParameter typeId */
                        typeId?: (number|null);

                        /** ValueParameter varargElementType */
                        varargElementType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** ValueParameter varargElementTypeId */
                        varargElementTypeId?: (number|null);

                        /** ValueParameter annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** ValueParameter annotationParameterDefaultValue */
                        annotationParameterDefaultValue?: (org.jetbrains.kotlin.metadata.Annotation.Argument.Value.$Properties|null);

                        /** ValueParameter equalityBoundType */
                        equalityBoundType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** ValueParameter equalityBoundTypeId */
                        equalityBoundTypeId?: (number|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a ValueParameter. */
                    type $Shape = org.jetbrains.kotlin.metadata.ValueParameter.$Properties;
                }

                /**
                 * Properties of a TypeAlias.
                 * @deprecated Use org.jetbrains.kotlin.metadata.TypeAlias.$Properties instead.
                 */
                interface ITypeAlias extends org.jetbrains.kotlin.metadata.TypeAlias.$Properties {
                }

                /** Represents a TypeAlias. */
                class TypeAlias {

                    /**
                     * Constructs a new TypeAlias.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.TypeAlias.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** TypeAlias flags. */
                    flags: number;

                    /** TypeAlias name. */
                    name: number;

                    /** TypeAlias typeParameter. */
                    typeParameter: org.jetbrains.kotlin.metadata.TypeParameter.$Properties[];

                    /** TypeAlias underlyingType. */
                    underlyingType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** TypeAlias underlyingTypeId. */
                    underlyingTypeId: number;

                    /** TypeAlias expandedType. */
                    expandedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** TypeAlias expandedTypeId. */
                    expandedTypeId: number;

                    /** TypeAlias annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /** TypeAlias versionRequirement. */
                    versionRequirement: number[];

                    /** TypeAlias compilerPluginData. */
                    compilerPluginData: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[];

                    /**
                     * Decodes a TypeAlias message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape} TypeAlias
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape;

                    /**
                     * Decodes a TypeAlias message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape} TypeAlias
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.TypeAlias & org.jetbrains.kotlin.metadata.TypeAlias.$Shape;

                    /**
                     * Creates a TypeAlias message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns TypeAlias
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.TypeAlias;

                    /**
                     * Creates a plain object from a TypeAlias message. Also converts values to other types if specified.
                     * @param message TypeAlias
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.TypeAlias, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this TypeAlias to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for TypeAlias
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace TypeAlias {

                    /** Properties of a TypeAlias. */
                    interface $Properties {

                        /** TypeAlias flags */
                        flags?: (number|null);

                        /** TypeAlias name */
                        name: number;

                        /** TypeAlias typeParameter */
                        typeParameter?: (org.jetbrains.kotlin.metadata.TypeParameter.$Properties[]|null);

                        /** TypeAlias underlyingType */
                        underlyingType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** TypeAlias underlyingTypeId */
                        underlyingTypeId?: (number|null);

                        /** TypeAlias expandedType */
                        expandedType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** TypeAlias expandedTypeId */
                        expandedTypeId?: (number|null);

                        /** TypeAlias annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** TypeAlias versionRequirement */
                        versionRequirement?: (number[]|null);

                        /** TypeAlias compilerPluginData */
                        compilerPluginData?: (org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a TypeAlias. */
                    type $Shape = org.jetbrains.kotlin.metadata.TypeAlias.$Properties;
                }

                /**
                 * Properties of an EnumEntry.
                 * @deprecated Use org.jetbrains.kotlin.metadata.EnumEntry.$Properties instead.
                 */
                interface IEnumEntry extends org.jetbrains.kotlin.metadata.EnumEntry.$Properties {
                }

                /** Represents an EnumEntry. */
                class EnumEntry {

                    /**
                     * Constructs a new EnumEntry.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.EnumEntry.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** EnumEntry name. */
                    name: number;

                    /** EnumEntry annotation. */
                    annotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes an EnumEntry message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape} EnumEntry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape;

                    /**
                     * Decodes an EnumEntry message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape} EnumEntry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.EnumEntry & org.jetbrains.kotlin.metadata.EnumEntry.$Shape;

                    /**
                     * Creates an EnumEntry message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns EnumEntry
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.EnumEntry;

                    /**
                     * Creates a plain object from an EnumEntry message. Also converts values to other types if specified.
                     * @param message EnumEntry
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.EnumEntry, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this EnumEntry to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for EnumEntry
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace EnumEntry {

                    /** Properties of an EnumEntry. */
                    interface $Properties {

                        /** EnumEntry name */
                        name?: (number|null);

                        /** EnumEntry annotation */
                        annotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of an EnumEntry. */
                    type $Shape = org.jetbrains.kotlin.metadata.EnumEntry.$Properties;
                }

                /** Modality enum. */
                enum Modality {

                    /** FINAL value */
                    FINAL = 0,

                    /** OPEN value */
                    OPEN = 1,

                    /** ABSTRACT value */
                    ABSTRACT = 2,

                    /** SEALED value */
                    SEALED = 3
                }

                /** Visibility enum. */
                enum Visibility {

                    /** INTERNAL value */
                    INTERNAL = 0,

                    /** PRIVATE value */
                    PRIVATE = 1,

                    /** PROTECTED value */
                    PROTECTED = 2,

                    /** PUBLIC value */
                    PUBLIC = 3,

                    /** PRIVATE_TO_THIS value */
                    PRIVATE_TO_THIS = 4,

                    /** LOCAL value */
                    LOCAL = 5
                }

                /** MemberKind enum. */
                enum MemberKind {

                    /** DECLARATION value */
                    DECLARATION = 0,

                    /** FAKE_OVERRIDE value */
                    FAKE_OVERRIDE = 1,

                    /** DELEGATION value */
                    DELEGATION = 2,

                    /** SYNTHESIZED value */
                    SYNTHESIZED = 3
                }

                /** ReturnValueStatus enum. */
                enum ReturnValueStatus {

                    /** UNSPECIFIED value */
                    UNSPECIFIED = 0,

                    /** MUST_USE value */
                    MUST_USE = 1,

                    /** EXPLICITLY_IGNORABLE value */
                    EXPLICITLY_IGNORABLE = 2
                }

                /**
                 * Properties of a VersionRequirement.
                 * @deprecated Use org.jetbrains.kotlin.metadata.VersionRequirement.$Properties instead.
                 */
                interface IVersionRequirement extends org.jetbrains.kotlin.metadata.VersionRequirement.$Properties {
                }

                /** Represents a VersionRequirement. */
                class VersionRequirement {

                    /**
                     * Constructs a new VersionRequirement.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.VersionRequirement.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** VersionRequirement version. */
                    version: number;

                    /** VersionRequirement versionFull. */
                    versionFull: number;

                    /** VersionRequirement level. */
                    level: org.jetbrains.kotlin.metadata.VersionRequirement.Level;

                    /** VersionRequirement errorCode. */
                    errorCode: number;

                    /** VersionRequirement message. */
                    message: number;

                    /** VersionRequirement versionKind. */
                    versionKind: org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind;

                    /**
                     * Decodes a VersionRequirement message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape} VersionRequirement
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape;

                    /**
                     * Decodes a VersionRequirement message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape} VersionRequirement
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.VersionRequirement & org.jetbrains.kotlin.metadata.VersionRequirement.$Shape;

                    /**
                     * Creates a VersionRequirement message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns VersionRequirement
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.VersionRequirement;

                    /**
                     * Creates a plain object from a VersionRequirement message. Also converts values to other types if specified.
                     * @param message VersionRequirement
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.VersionRequirement, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this VersionRequirement to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for VersionRequirement
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace VersionRequirement {

                    /** Properties of a VersionRequirement. */
                    interface $Properties {

                        /** VersionRequirement version */
                        version?: (number|null);

                        /** VersionRequirement versionFull */
                        versionFull?: (number|null);

                        /** VersionRequirement level */
                        level?: (org.jetbrains.kotlin.metadata.VersionRequirement.Level|null);

                        /** VersionRequirement errorCode */
                        errorCode?: (number|null);

                        /** VersionRequirement message */
                        message?: (number|null);

                        /** VersionRequirement versionKind */
                        versionKind?: (org.jetbrains.kotlin.metadata.VersionRequirement.VersionKind|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a VersionRequirement. */
                    type $Shape = org.jetbrains.kotlin.metadata.VersionRequirement.$Properties;

                    /** Level enum. */
                    enum Level {

                        /** WARNING value */
                        WARNING = 0,

                        /** ERROR value */
                        ERROR = 1,

                        /** HIDDEN value */
                        HIDDEN = 2
                    }

                    /** VersionKind enum. */
                    enum VersionKind {

                        /** LANGUAGE_VERSION value */
                        LANGUAGE_VERSION = 0,

                        /** COMPILER_VERSION value */
                        COMPILER_VERSION = 1,

                        /** API_VERSION value */
                        API_VERSION = 2
                    }
                }

                /**
                 * Properties of a VersionRequirementTable.
                 * @deprecated Use org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties instead.
                 */
                interface IVersionRequirementTable extends org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties {
                }

                /** Represents a VersionRequirementTable. */
                class VersionRequirementTable {

                    /**
                     * Constructs a new VersionRequirementTable.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** VersionRequirementTable requirement. */
                    requirement: org.jetbrains.kotlin.metadata.VersionRequirement.$Properties[];

                    /**
                     * Decodes a VersionRequirementTable message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape} VersionRequirementTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape;

                    /**
                     * Decodes a VersionRequirementTable message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape} VersionRequirementTable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.VersionRequirementTable & org.jetbrains.kotlin.metadata.VersionRequirementTable.$Shape;

                    /**
                     * Creates a VersionRequirementTable message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns VersionRequirementTable
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.VersionRequirementTable;

                    /**
                     * Creates a plain object from a VersionRequirementTable message. Also converts values to other types if specified.
                     * @param message VersionRequirementTable
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.VersionRequirementTable, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this VersionRequirementTable to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for VersionRequirementTable
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace VersionRequirementTable {

                    /** Properties of a VersionRequirementTable. */
                    interface $Properties {

                        /** VersionRequirementTable requirement */
                        requirement?: (org.jetbrains.kotlin.metadata.VersionRequirement.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a VersionRequirementTable. */
                    type $Shape = org.jetbrains.kotlin.metadata.VersionRequirementTable.$Properties;
                }

                /**
                 * Properties of a PackageFragment.
                 * @deprecated Use org.jetbrains.kotlin.metadata.PackageFragment.$Properties instead.
                 */
                interface IPackageFragment extends org.jetbrains.kotlin.metadata.PackageFragment.$Properties {
                }

                /** Represents a PackageFragment. */
                class PackageFragment {

                    /**
                     * Constructs a new PackageFragment.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.PackageFragment.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** PackageFragment strings. */
                    strings?: (org.jetbrains.kotlin.metadata.StringTable.$Properties|null);

                    /** PackageFragment qualifiedNames. */
                    qualifiedNames?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null);

                    /** PackageFragment package. */
                    package?: (org.jetbrains.kotlin.metadata.Package.$Properties|null);

                    /** PackageFragment class. */
                    class: org.jetbrains.kotlin.metadata.Class.$Properties[];

                    /** PackageFragment fileAnnotation. */
                    fileAnnotation: org.jetbrains.kotlin.metadata.Annotation.$Properties[];

                    /**
                     * Decodes a PackageFragment message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape} PackageFragment
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape;

                    /**
                     * Decodes a PackageFragment message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape} PackageFragment
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.PackageFragment & org.jetbrains.kotlin.metadata.PackageFragment.$Shape;

                    /**
                     * Creates a PackageFragment message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns PackageFragment
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.PackageFragment;

                    /**
                     * Creates a plain object from a PackageFragment message. Also converts values to other types if specified.
                     * @param message PackageFragment
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.PackageFragment, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this PackageFragment to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for PackageFragment
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace PackageFragment {

                    /** Properties of a PackageFragment. */
                    interface $Properties {

                        /** PackageFragment strings */
                        strings?: (org.jetbrains.kotlin.metadata.StringTable.$Properties|null);

                        /** PackageFragment qualifiedNames */
                        qualifiedNames?: (org.jetbrains.kotlin.metadata.QualifiedNameTable.$Properties|null);

                        /** PackageFragment package */
                        "package"?: (org.jetbrains.kotlin.metadata.Package.$Properties|null);

                        /** PackageFragment class */
                        "class"?: (org.jetbrains.kotlin.metadata.Class.$Properties[]|null);

                        /** PackageFragment fileAnnotation */
                        fileAnnotation?: (org.jetbrains.kotlin.metadata.Annotation.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a PackageFragment. */
                    type $Shape = org.jetbrains.kotlin.metadata.PackageFragment.$Properties;
                }

                /**
                 * Properties of a Contract.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Contract.$Properties instead.
                 */
                interface IContract extends org.jetbrains.kotlin.metadata.Contract.$Properties {
                }

                /** Represents a Contract. */
                class Contract {

                    /**
                     * Constructs a new Contract.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Contract.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Contract effect. */
                    effect: org.jetbrains.kotlin.metadata.Effect.$Properties[];

                    /**
                     * Decodes a Contract message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape} Contract
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape;

                    /**
                     * Decodes a Contract message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape} Contract
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Contract & org.jetbrains.kotlin.metadata.Contract.$Shape;

                    /**
                     * Creates a Contract message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Contract
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Contract;

                    /**
                     * Creates a plain object from a Contract message. Also converts values to other types if specified.
                     * @param message Contract
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Contract, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Contract to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Contract
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Contract {

                    /** Properties of a Contract. */
                    interface $Properties {

                        /** Contract effect */
                        effect?: (org.jetbrains.kotlin.metadata.Effect.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a Contract. */
                    type $Shape = org.jetbrains.kotlin.metadata.Contract.$Properties;
                }

                /**
                 * Properties of an Effect.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Effect.$Properties instead.
                 */
                interface IEffect extends org.jetbrains.kotlin.metadata.Effect.$Properties {
                }

                /** Represents an Effect. */
                class Effect {

                    /**
                     * Constructs a new Effect.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Effect.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Effect effectType. */
                    effectType: org.jetbrains.kotlin.metadata.Effect.EffectType;

                    /** Effect effectConstructorArgument. */
                    effectConstructorArgument: org.jetbrains.kotlin.metadata.Expression.$Properties[];

                    /** Effect conclusionOfConditionalEffect. */
                    conclusionOfConditionalEffect?: (org.jetbrains.kotlin.metadata.Expression.$Properties|null);

                    /** Effect kind. */
                    kind: org.jetbrains.kotlin.metadata.Effect.InvocationKind;

                    /** Effect conditionKind. */
                    conditionKind: org.jetbrains.kotlin.metadata.Effect.EffectConditionKind;

                    /**
                     * Decodes an Effect message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape} Effect
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape;

                    /**
                     * Decodes an Effect message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape} Effect
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Effect & org.jetbrains.kotlin.metadata.Effect.$Shape;

                    /**
                     * Creates an Effect message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Effect
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Effect;

                    /**
                     * Creates a plain object from an Effect message. Also converts values to other types if specified.
                     * @param message Effect
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Effect, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Effect to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Effect
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Effect {

                    /** Properties of an Effect. */
                    interface $Properties {

                        /** Effect effectType */
                        effectType?: (org.jetbrains.kotlin.metadata.Effect.EffectType|null);

                        /** Effect effectConstructorArgument */
                        effectConstructorArgument?: (org.jetbrains.kotlin.metadata.Expression.$Properties[]|null);

                        /** Effect conclusionOfConditionalEffect */
                        conclusionOfConditionalEffect?: (org.jetbrains.kotlin.metadata.Expression.$Properties|null);

                        /** Effect kind */
                        kind?: (org.jetbrains.kotlin.metadata.Effect.InvocationKind|null);

                        /** Effect conditionKind */
                        conditionKind?: (org.jetbrains.kotlin.metadata.Effect.EffectConditionKind|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of an Effect. */
                    type $Shape = org.jetbrains.kotlin.metadata.Effect.$Properties;

                    /** EffectType enum. */
                    enum EffectType {

                        /** RETURNS_CONSTANT value */
                        RETURNS_CONSTANT = 0,

                        /** CALLS value */
                        CALLS = 1,

                        /** RETURNS_NOT_NULL value */
                        RETURNS_NOT_NULL = 2,

                        /** RETURNS_RESULT_OF value */
                        RETURNS_RESULT_OF = 3,

                        /** RETURNS_PARAMETER value */
                        RETURNS_PARAMETER = 4
                    }

                    /** InvocationKind enum. */
                    enum InvocationKind {

                        /** AT_MOST_ONCE value */
                        AT_MOST_ONCE = 0,

                        /** EXACTLY_ONCE value */
                        EXACTLY_ONCE = 1,

                        /** AT_LEAST_ONCE value */
                        AT_LEAST_ONCE = 2
                    }

                    /** EffectConditionKind enum. */
                    enum EffectConditionKind {

                        /** CONCLUSION_CONDITION value */
                        CONCLUSION_CONDITION = 0,

                        /** RETURNS_CONDITION value */
                        RETURNS_CONDITION = 1,

                        /** HOLDSIN_CONDITION value */
                        HOLDSIN_CONDITION = 2
                    }
                }

                /**
                 * Properties of an Expression.
                 * @deprecated Use org.jetbrains.kotlin.metadata.Expression.$Properties instead.
                 */
                interface IExpression extends org.jetbrains.kotlin.metadata.Expression.$Properties {
                }

                /** Represents an Expression. */
                class Expression {

                    /**
                     * Constructs a new Expression.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.Expression.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** Expression flags. */
                    flags: number;

                    /** Expression valueParameterReference. */
                    valueParameterReference: number;

                    /** Expression constantValue. */
                    constantValue: org.jetbrains.kotlin.metadata.Expression.ConstantValue;

                    /** Expression isInstanceType. */
                    isInstanceType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                    /** Expression isInstanceTypeId. */
                    isInstanceTypeId: number;

                    /** Expression andArgument. */
                    andArgument: org.jetbrains.kotlin.metadata.Expression.$Properties[];

                    /** Expression orArgument. */
                    orArgument: org.jetbrains.kotlin.metadata.Expression.$Properties[];

                    /**
                     * Decodes an Expression message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape} Expression
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape;

                    /**
                     * Decodes an Expression message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape} Expression
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.Expression & org.jetbrains.kotlin.metadata.Expression.$Shape;

                    /**
                     * Creates an Expression message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Expression
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.Expression;

                    /**
                     * Creates a plain object from an Expression message. Also converts values to other types if specified.
                     * @param message Expression
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.Expression, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Expression to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for Expression
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace Expression {

                    /** Properties of an Expression. */
                    interface $Properties {

                        /** Expression flags */
                        flags?: (number|null);

                        /** Expression valueParameterReference */
                        valueParameterReference?: (number|null);

                        /** Expression constantValue */
                        constantValue?: (org.jetbrains.kotlin.metadata.Expression.ConstantValue|null);

                        /** Expression isInstanceType */
                        isInstanceType?: (org.jetbrains.kotlin.metadata.Type.$Properties|null);

                        /** Expression isInstanceTypeId */
                        isInstanceTypeId?: (number|null);

                        /** Expression andArgument */
                        andArgument?: (org.jetbrains.kotlin.metadata.Expression.$Properties[]|null);

                        /** Expression orArgument */
                        orArgument?: (org.jetbrains.kotlin.metadata.Expression.$Properties[]|null);

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of an Expression. */
                    type $Shape = org.jetbrains.kotlin.metadata.Expression.$Properties;

                    /** ConstantValue enum. */
                    enum ConstantValue {

                        /** TRUE value */
                        TRUE = 0,

                        /** FALSE value */
                        FALSE = 1,

                        /** NULL value */
                        NULL = 2
                    }
                }

                /**
                 * Properties of a CompilerPluginData.
                 * @deprecated Use org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties instead.
                 */
                interface ICompilerPluginData extends org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties {
                }

                /** Represents a CompilerPluginData. */
                class CompilerPluginData {

                    /**
                     * Constructs a new CompilerPluginData.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];

                    /** CompilerPluginData pluginId. */
                    pluginId: number;

                    /** CompilerPluginData data. */
                    data: Uint8Array;

                    /**
                     * Decodes a CompilerPluginData message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape} CompilerPluginData
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape;

                    /**
                     * Decodes a CompilerPluginData message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns {org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape} CompilerPluginData
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): org.jetbrains.kotlin.metadata.CompilerPluginData & org.jetbrains.kotlin.metadata.CompilerPluginData.$Shape;

                    /**
                     * Creates a CompilerPluginData message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns CompilerPluginData
                     */
                    static fromObject(object: { [k: string]: any }): org.jetbrains.kotlin.metadata.CompilerPluginData;

                    /**
                     * Creates a plain object from a CompilerPluginData message. Also converts values to other types if specified.
                     * @param message CompilerPluginData
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    static toObject(message: org.jetbrains.kotlin.metadata.CompilerPluginData, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this CompilerPluginData to JSON.
                     * @returns JSON object
                     */
                    toJSON(): { [k: string]: any };

                    /**
                     * Gets the type url for CompilerPluginData
                     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns The type url
                     */
                    static getTypeUrl(prefix?: string): string;
                }

                namespace CompilerPluginData {

                    /** Properties of a CompilerPluginData. */
                    interface $Properties {

                        /** CompilerPluginData pluginId */
                        pluginId: number;

                        /** CompilerPluginData data */
                        data: Uint8Array;

                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: Uint8Array[];
                    }

                    /** Shape of a CompilerPluginData. */
                    type $Shape = org.jetbrains.kotlin.metadata.CompilerPluginData.$Properties;
                }
            }
        }
    }
}

/** Namespace google. */
export namespace google {

    /** Namespace protobuf. */
    namespace protobuf {

        /**
         * Properties of a FileDescriptorSet.
         * @deprecated Use google.protobuf.FileDescriptorSet.$Properties instead.
         */
        interface IFileDescriptorSet extends google.protobuf.FileDescriptorSet.$Properties {
        }

        /** Represents a FileDescriptorSet. */
        class FileDescriptorSet {

            /**
             * Constructs a new FileDescriptorSet.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.FileDescriptorSet.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** FileDescriptorSet file. */
            file: google.protobuf.FileDescriptorProto.$Properties[];

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape} FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape} FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorSet & google.protobuf.FileDescriptorSet.$Shape;

            /**
             * Creates a FileDescriptorSet message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorSet
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorSet;

            /**
             * Creates a plain object from a FileDescriptorSet message. Also converts values to other types if specified.
             * @param message FileDescriptorSet
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.FileDescriptorSet, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorSet to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for FileDescriptorSet
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace FileDescriptorSet {

            /** Properties of a FileDescriptorSet. */
            interface $Properties {

                /** FileDescriptorSet file */
                file?: (google.protobuf.FileDescriptorProto.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a FileDescriptorSet. */
            type $Shape = google.protobuf.FileDescriptorSet.$Properties;
        }

        /**
         * Properties of a FileDescriptorProto.
         * @deprecated Use google.protobuf.FileDescriptorProto.$Properties instead.
         */
        interface IFileDescriptorProto extends google.protobuf.FileDescriptorProto.$Properties {
        }

        /** Represents a FileDescriptorProto. */
        class FileDescriptorProto {

            /**
             * Constructs a new FileDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.FileDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** FileDescriptorProto name. */
            name: string;

            /** FileDescriptorProto package. */
            package: string;

            /** FileDescriptorProto dependency. */
            dependency: string[];

            /** FileDescriptorProto publicDependency. */
            publicDependency: number[];

            /** FileDescriptorProto weakDependency. */
            weakDependency: number[];

            /** FileDescriptorProto messageType. */
            messageType: google.protobuf.DescriptorProto.$Properties[];

            /** FileDescriptorProto enumType. */
            enumType: google.protobuf.EnumDescriptorProto.$Properties[];

            /** FileDescriptorProto service. */
            service: google.protobuf.ServiceDescriptorProto.$Properties[];

            /** FileDescriptorProto extension. */
            extension: google.protobuf.FieldDescriptorProto.$Properties[];

            /** FileDescriptorProto options. */
            options?: (google.protobuf.FileOptions.$Properties|null);

            /** FileDescriptorProto sourceCodeInfo. */
            sourceCodeInfo?: (google.protobuf.SourceCodeInfo.$Properties|null);

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape} FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape} FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorProto & google.protobuf.FileDescriptorProto.$Shape;

            /**
             * Creates a FileDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorProto;

            /**
             * Creates a plain object from a FileDescriptorProto message. Also converts values to other types if specified.
             * @param message FileDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.FileDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for FileDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace FileDescriptorProto {

            /** Properties of a FileDescriptorProto. */
            interface $Properties {

                /** FileDescriptorProto name */
                name?: (string|null);

                /** FileDescriptorProto package */
                "package"?: (string|null);

                /** FileDescriptorProto dependency */
                dependency?: (string[]|null);

                /** FileDescriptorProto publicDependency */
                publicDependency?: (number[]|null);

                /** FileDescriptorProto weakDependency */
                weakDependency?: (number[]|null);

                /** FileDescriptorProto messageType */
                messageType?: (google.protobuf.DescriptorProto.$Properties[]|null);

                /** FileDescriptorProto enumType */
                enumType?: (google.protobuf.EnumDescriptorProto.$Properties[]|null);

                /** FileDescriptorProto service */
                service?: (google.protobuf.ServiceDescriptorProto.$Properties[]|null);

                /** FileDescriptorProto extension */
                extension?: (google.protobuf.FieldDescriptorProto.$Properties[]|null);

                /** FileDescriptorProto options */
                options?: (google.protobuf.FileOptions.$Properties|null);

                /** FileDescriptorProto sourceCodeInfo */
                sourceCodeInfo?: (google.protobuf.SourceCodeInfo.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a FileDescriptorProto. */
            type $Shape = google.protobuf.FileDescriptorProto.$Properties;
        }

        /**
         * Properties of a DescriptorProto.
         * @deprecated Use google.protobuf.DescriptorProto.$Properties instead.
         */
        interface IDescriptorProto extends google.protobuf.DescriptorProto.$Properties {
        }

        /** Represents a DescriptorProto. */
        class DescriptorProto {

            /**
             * Constructs a new DescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.DescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** DescriptorProto name. */
            name: string;

            /** DescriptorProto field. */
            field: google.protobuf.FieldDescriptorProto.$Properties[];

            /** DescriptorProto extension. */
            extension: google.protobuf.FieldDescriptorProto.$Properties[];

            /** DescriptorProto nestedType. */
            nestedType: google.protobuf.DescriptorProto.$Properties[];

            /** DescriptorProto enumType. */
            enumType: google.protobuf.EnumDescriptorProto.$Properties[];

            /** DescriptorProto extensionRange. */
            extensionRange: google.protobuf.DescriptorProto.ExtensionRange.$Properties[];

            /** DescriptorProto options. */
            options?: (google.protobuf.MessageOptions.$Properties|null);

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape} DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape} DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto & google.protobuf.DescriptorProto.$Shape;

            /**
             * Creates a DescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto;

            /**
             * Creates a plain object from a DescriptorProto message. Also converts values to other types if specified.
             * @param message DescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.DescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for DescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace DescriptorProto {

            /** Properties of a DescriptorProto. */
            interface $Properties {

                /** DescriptorProto name */
                name?: (string|null);

                /** DescriptorProto field */
                field?: (google.protobuf.FieldDescriptorProto.$Properties[]|null);

                /** DescriptorProto extension */
                extension?: (google.protobuf.FieldDescriptorProto.$Properties[]|null);

                /** DescriptorProto nestedType */
                nestedType?: (google.protobuf.DescriptorProto.$Properties[]|null);

                /** DescriptorProto enumType */
                enumType?: (google.protobuf.EnumDescriptorProto.$Properties[]|null);

                /** DescriptorProto extensionRange */
                extensionRange?: (google.protobuf.DescriptorProto.ExtensionRange.$Properties[]|null);

                /** DescriptorProto options */
                options?: (google.protobuf.MessageOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a DescriptorProto. */
            type $Shape = google.protobuf.DescriptorProto.$Properties;

            /**
             * Properties of an ExtensionRange.
             * @deprecated Use google.protobuf.DescriptorProto.ExtensionRange.$Properties instead.
             */
            interface IExtensionRange extends google.protobuf.DescriptorProto.ExtensionRange.$Properties {
            }

            /** Represents an ExtensionRange. */
            class ExtensionRange {

                /**
                 * Constructs a new ExtensionRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.DescriptorProto.ExtensionRange.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** ExtensionRange start. */
                start: number;

                /** ExtensionRange end. */
                end: number;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape} ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape} ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto.ExtensionRange & google.protobuf.DescriptorProto.ExtensionRange.$Shape;

                /**
                 * Creates an ExtensionRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ExtensionRange
                 */
                static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Creates a plain object from an ExtensionRange message. Also converts values to other types if specified.
                 * @param message ExtensionRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: google.protobuf.DescriptorProto.ExtensionRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ExtensionRange to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for ExtensionRange
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace ExtensionRange {

                /** Properties of an ExtensionRange. */
                interface $Properties {

                    /** ExtensionRange start */
                    start?: (number|null);

                    /** ExtensionRange end */
                    end?: (number|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of an ExtensionRange. */
                type $Shape = google.protobuf.DescriptorProto.ExtensionRange.$Properties;
            }
        }

        /**
         * Properties of a FieldDescriptorProto.
         * @deprecated Use google.protobuf.FieldDescriptorProto.$Properties instead.
         */
        interface IFieldDescriptorProto extends google.protobuf.FieldDescriptorProto.$Properties {
        }

        /** Represents a FieldDescriptorProto. */
        class FieldDescriptorProto {

            /**
             * Constructs a new FieldDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.FieldDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** FieldDescriptorProto name. */
            name: string;

            /** FieldDescriptorProto number. */
            number: number;

            /** FieldDescriptorProto label. */
            label: google.protobuf.FieldDescriptorProto.Label;

            /** FieldDescriptorProto type. */
            type: google.protobuf.FieldDescriptorProto.Type;

            /** FieldDescriptorProto typeName. */
            typeName: string;

            /** FieldDescriptorProto extendee. */
            extendee: string;

            /** FieldDescriptorProto defaultValue. */
            defaultValue: string;

            /** FieldDescriptorProto options. */
            options?: (google.protobuf.FieldOptions.$Properties|null);

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape} FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape} FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldDescriptorProto & google.protobuf.FieldDescriptorProto.$Shape;

            /**
             * Creates a FieldDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.FieldDescriptorProto;

            /**
             * Creates a plain object from a FieldDescriptorProto message. Also converts values to other types if specified.
             * @param message FieldDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.FieldDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for FieldDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace FieldDescriptorProto {

            /** Properties of a FieldDescriptorProto. */
            interface $Properties {

                /** FieldDescriptorProto name */
                name?: (string|null);

                /** FieldDescriptorProto number */
                number?: (number|null);

                /** FieldDescriptorProto label */
                label?: (google.protobuf.FieldDescriptorProto.Label|null);

                /** FieldDescriptorProto type */
                type?: (google.protobuf.FieldDescriptorProto.Type|null);

                /** FieldDescriptorProto typeName */
                typeName?: (string|null);

                /** FieldDescriptorProto extendee */
                extendee?: (string|null);

                /** FieldDescriptorProto defaultValue */
                defaultValue?: (string|null);

                /** FieldDescriptorProto options */
                options?: (google.protobuf.FieldOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a FieldDescriptorProto. */
            type $Shape = google.protobuf.FieldDescriptorProto.$Properties;

            /** Type enum. */
            enum Type {

                /** TYPE_DOUBLE value */
                TYPE_DOUBLE = 1,

                /** TYPE_FLOAT value */
                TYPE_FLOAT = 2,

                /** TYPE_INT64 value */
                TYPE_INT64 = 3,

                /** TYPE_UINT64 value */
                TYPE_UINT64 = 4,

                /** TYPE_INT32 value */
                TYPE_INT32 = 5,

                /** TYPE_FIXED64 value */
                TYPE_FIXED64 = 6,

                /** TYPE_FIXED32 value */
                TYPE_FIXED32 = 7,

                /** TYPE_BOOL value */
                TYPE_BOOL = 8,

                /** TYPE_STRING value */
                TYPE_STRING = 9,

                /** TYPE_GROUP value */
                TYPE_GROUP = 10,

                /** TYPE_MESSAGE value */
                TYPE_MESSAGE = 11,

                /** TYPE_BYTES value */
                TYPE_BYTES = 12,

                /** TYPE_UINT32 value */
                TYPE_UINT32 = 13,

                /** TYPE_ENUM value */
                TYPE_ENUM = 14,

                /** TYPE_SFIXED32 value */
                TYPE_SFIXED32 = 15,

                /** TYPE_SFIXED64 value */
                TYPE_SFIXED64 = 16,

                /** TYPE_SINT32 value */
                TYPE_SINT32 = 17,

                /** TYPE_SINT64 value */
                TYPE_SINT64 = 18
            }

            /** Label enum. */
            enum Label {

                /** LABEL_OPTIONAL value */
                LABEL_OPTIONAL = 1,

                /** LABEL_REQUIRED value */
                LABEL_REQUIRED = 2,

                /** LABEL_REPEATED value */
                LABEL_REPEATED = 3
            }
        }

        /**
         * Properties of an EnumDescriptorProto.
         * @deprecated Use google.protobuf.EnumDescriptorProto.$Properties instead.
         */
        interface IEnumDescriptorProto extends google.protobuf.EnumDescriptorProto.$Properties {
        }

        /** Represents an EnumDescriptorProto. */
        class EnumDescriptorProto {

            /**
             * Constructs a new EnumDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.EnumDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** EnumDescriptorProto name. */
            name: string;

            /** EnumDescriptorProto value. */
            value: google.protobuf.EnumValueDescriptorProto.$Properties[];

            /** EnumDescriptorProto options. */
            options?: (google.protobuf.EnumOptions.$Properties|null);

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape} EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape} EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumDescriptorProto & google.protobuf.EnumDescriptorProto.$Shape;

            /**
             * Creates an EnumDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.EnumDescriptorProto;

            /**
             * Creates a plain object from an EnumDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.EnumDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for EnumDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace EnumDescriptorProto {

            /** Properties of an EnumDescriptorProto. */
            interface $Properties {

                /** EnumDescriptorProto name */
                name?: (string|null);

                /** EnumDescriptorProto value */
                value?: (google.protobuf.EnumValueDescriptorProto.$Properties[]|null);

                /** EnumDescriptorProto options */
                options?: (google.protobuf.EnumOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of an EnumDescriptorProto. */
            type $Shape = google.protobuf.EnumDescriptorProto.$Properties;
        }

        /**
         * Properties of an EnumValueDescriptorProto.
         * @deprecated Use google.protobuf.EnumValueDescriptorProto.$Properties instead.
         */
        interface IEnumValueDescriptorProto extends google.protobuf.EnumValueDescriptorProto.$Properties {
        }

        /** Represents an EnumValueDescriptorProto. */
        class EnumValueDescriptorProto {

            /**
             * Constructs a new EnumValueDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.EnumValueDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** EnumValueDescriptorProto name. */
            name: string;

            /** EnumValueDescriptorProto number. */
            number: number;

            /** EnumValueDescriptorProto options. */
            options?: (google.protobuf.EnumValueOptions.$Properties|null);

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape} EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape} EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueDescriptorProto & google.protobuf.EnumValueDescriptorProto.$Shape;

            /**
             * Creates an EnumValueDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueDescriptorProto;

            /**
             * Creates a plain object from an EnumValueDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumValueDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.EnumValueDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for EnumValueDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace EnumValueDescriptorProto {

            /** Properties of an EnumValueDescriptorProto. */
            interface $Properties {

                /** EnumValueDescriptorProto name */
                name?: (string|null);

                /** EnumValueDescriptorProto number */
                number?: (number|null);

                /** EnumValueDescriptorProto options */
                options?: (google.protobuf.EnumValueOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of an EnumValueDescriptorProto. */
            type $Shape = google.protobuf.EnumValueDescriptorProto.$Properties;
        }

        /**
         * Properties of a ServiceDescriptorProto.
         * @deprecated Use google.protobuf.ServiceDescriptorProto.$Properties instead.
         */
        interface IServiceDescriptorProto extends google.protobuf.ServiceDescriptorProto.$Properties {
        }

        /** Represents a ServiceDescriptorProto. */
        class ServiceDescriptorProto {

            /**
             * Constructs a new ServiceDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ServiceDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** ServiceDescriptorProto name. */
            name: string;

            /** ServiceDescriptorProto method. */
            method: google.protobuf.MethodDescriptorProto.$Properties[];

            /** ServiceDescriptorProto options. */
            options?: (google.protobuf.ServiceOptions.$Properties|null);

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape} ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape} ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceDescriptorProto & google.protobuf.ServiceDescriptorProto.$Shape;

            /**
             * Creates a ServiceDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.ServiceDescriptorProto;

            /**
             * Creates a plain object from a ServiceDescriptorProto message. Also converts values to other types if specified.
             * @param message ServiceDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.ServiceDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for ServiceDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace ServiceDescriptorProto {

            /** Properties of a ServiceDescriptorProto. */
            interface $Properties {

                /** ServiceDescriptorProto name */
                name?: (string|null);

                /** ServiceDescriptorProto method */
                method?: (google.protobuf.MethodDescriptorProto.$Properties[]|null);

                /** ServiceDescriptorProto options */
                options?: (google.protobuf.ServiceOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a ServiceDescriptorProto. */
            type $Shape = google.protobuf.ServiceDescriptorProto.$Properties;
        }

        /**
         * Properties of a MethodDescriptorProto.
         * @deprecated Use google.protobuf.MethodDescriptorProto.$Properties instead.
         */
        interface IMethodDescriptorProto extends google.protobuf.MethodDescriptorProto.$Properties {
        }

        /** Represents a MethodDescriptorProto. */
        class MethodDescriptorProto {

            /**
             * Constructs a new MethodDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.MethodDescriptorProto.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** MethodDescriptorProto name. */
            name: string;

            /** MethodDescriptorProto inputType. */
            inputType: string;

            /** MethodDescriptorProto outputType. */
            outputType: string;

            /** MethodDescriptorProto options. */
            options?: (google.protobuf.MethodOptions.$Properties|null);

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape} MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape} MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodDescriptorProto & google.protobuf.MethodDescriptorProto.$Shape;

            /**
             * Creates a MethodDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodDescriptorProto
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.MethodDescriptorProto;

            /**
             * Creates a plain object from a MethodDescriptorProto message. Also converts values to other types if specified.
             * @param message MethodDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.MethodDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodDescriptorProto to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for MethodDescriptorProto
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace MethodDescriptorProto {

            /** Properties of a MethodDescriptorProto. */
            interface $Properties {

                /** MethodDescriptorProto name */
                name?: (string|null);

                /** MethodDescriptorProto inputType */
                inputType?: (string|null);

                /** MethodDescriptorProto outputType */
                outputType?: (string|null);

                /** MethodDescriptorProto options */
                options?: (google.protobuf.MethodOptions.$Properties|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a MethodDescriptorProto. */
            type $Shape = google.protobuf.MethodDescriptorProto.$Properties;
        }

        /**
         * Properties of a FileOptions.
         * @deprecated Use google.protobuf.FileOptions.$Properties instead.
         */
        interface IFileOptions extends google.protobuf.FileOptions.$Properties {
        }

        /** Represents a FileOptions. */
        class FileOptions {

            /**
             * Constructs a new FileOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.FileOptions.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** FileOptions javaPackage. */
            javaPackage: string;

            /** FileOptions javaOuterClassname. */
            javaOuterClassname: string;

            /** FileOptions javaMultipleFiles. */
            javaMultipleFiles: boolean;

            /** FileOptions javaGenerateEqualsAndHash. */
            javaGenerateEqualsAndHash: boolean;

            /** FileOptions optimizeFor. */
            optimizeFor: google.protobuf.FileOptions.OptimizeMode;

            /** FileOptions goPackage. */
            goPackage: string;

            /** FileOptions ccGenericServices. */
            ccGenericServices: boolean;

            /** FileOptions javaGenericServices. */
            javaGenericServices: boolean;

            /** FileOptions pyGenericServices. */
            pyGenericServices: boolean;

            /** FileOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes a FileOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape} FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape;

            /**
             * Decodes a FileOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape} FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileOptions & google.protobuf.FileOptions.$Shape;

            /**
             * Creates a FileOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.FileOptions;

            /**
             * Creates a plain object from a FileOptions message. Also converts values to other types if specified.
             * @param message FileOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.FileOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for FileOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace FileOptions {

            /** Properties of a FileOptions. */
            interface $Properties {

                /** FileOptions javaPackage */
                javaPackage?: (string|null);

                /** FileOptions javaOuterClassname */
                javaOuterClassname?: (string|null);

                /** FileOptions javaMultipleFiles */
                javaMultipleFiles?: (boolean|null);

                /** FileOptions javaGenerateEqualsAndHash */
                javaGenerateEqualsAndHash?: (boolean|null);

                /** FileOptions optimizeFor */
                optimizeFor?: (google.protobuf.FileOptions.OptimizeMode|null);

                /** FileOptions goPackage */
                goPackage?: (string|null);

                /** FileOptions ccGenericServices */
                ccGenericServices?: (boolean|null);

                /** FileOptions javaGenericServices */
                javaGenericServices?: (boolean|null);

                /** FileOptions pyGenericServices */
                pyGenericServices?: (boolean|null);

                /** FileOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a FileOptions. */
            type $Shape = google.protobuf.FileOptions.$Properties;

            /** OptimizeMode enum. */
            enum OptimizeMode {

                /** SPEED value */
                SPEED = 1,

                /** CODE_SIZE value */
                CODE_SIZE = 2,

                /** LITE_RUNTIME value */
                LITE_RUNTIME = 3
            }
        }

        /**
         * Properties of a MessageOptions.
         * @deprecated Use google.protobuf.MessageOptions.$Properties instead.
         */
        interface IMessageOptions extends google.protobuf.MessageOptions.$Properties {
        }

        /** Represents a MessageOptions. */
        class MessageOptions {

            /**
             * Constructs a new MessageOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.MessageOptions.$Properties);

            /** MessageOptions .org.jetbrains.kotlin.metadata.skipMessageInComparison */
            ".org.jetbrains.kotlin.metadata.skipMessageInComparison": boolean;

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** MessageOptions messageSetWireFormat. */
            messageSetWireFormat: boolean;

            /** MessageOptions noStandardDescriptorAccessor. */
            noStandardDescriptorAccessor: boolean;

            /** MessageOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes a MessageOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape} MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape} MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MessageOptions & google.protobuf.MessageOptions.$Shape;

            /**
             * Creates a MessageOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MessageOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.MessageOptions;

            /**
             * Creates a plain object from a MessageOptions message. Also converts values to other types if specified.
             * @param message MessageOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.MessageOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MessageOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for MessageOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace MessageOptions {

            /** Properties of a MessageOptions. */
            interface $Properties {

                /** MessageOptions messageSetWireFormat */
                messageSetWireFormat?: (boolean|null);

                /** MessageOptions noStandardDescriptorAccessor */
                noStandardDescriptorAccessor?: (boolean|null);

                /** MessageOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** MessageOptions .org.jetbrains.kotlin.metadata.skipMessageInComparison */
                ".org.jetbrains.kotlin.metadata.skipMessageInComparison"?: (boolean|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a MessageOptions. */
            type $Shape = google.protobuf.MessageOptions.$Properties;
        }

        /**
         * Properties of a FieldOptions.
         * @deprecated Use google.protobuf.FieldOptions.$Properties instead.
         */
        interface IFieldOptions extends google.protobuf.FieldOptions.$Properties {
        }

        /** Represents a FieldOptions. */
        class FieldOptions {

            /**
             * Constructs a new FieldOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.FieldOptions.$Properties);

            /** FieldOptions .org.jetbrains.kotlin.metadata.skipInComparison */
            ".org.jetbrains.kotlin.metadata.skipInComparison": boolean;

            /** FieldOptions .org.jetbrains.kotlin.metadata.nameIdInTable */
            ".org.jetbrains.kotlin.metadata.nameIdInTable": boolean;

            /** FieldOptions .org.jetbrains.kotlin.metadata.fqNameIdInTable */
            ".org.jetbrains.kotlin.metadata.fqNameIdInTable": boolean;

            /** FieldOptions .org.jetbrains.kotlin.metadata.stringIdInTable */
            ".org.jetbrains.kotlin.metadata.stringIdInTable": boolean;

            /** FieldOptions .org.jetbrains.kotlin.metadata.typeIdInTable */
            ".org.jetbrains.kotlin.metadata.typeIdInTable": boolean;

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** FieldOptions ctype. */
            ctype: google.protobuf.FieldOptions.CType;

            /** FieldOptions packed. */
            packed: boolean;

            /** FieldOptions lazy. */
            lazy: boolean;

            /** FieldOptions deprecated. */
            deprecated: boolean;

            /** FieldOptions experimentalMapKey. */
            experimentalMapKey: string;

            /** FieldOptions weak. */
            weak: boolean;

            /** FieldOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes a FieldOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape} FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape} FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldOptions & google.protobuf.FieldOptions.$Shape;

            /**
             * Creates a FieldOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.FieldOptions;

            /**
             * Creates a plain object from a FieldOptions message. Also converts values to other types if specified.
             * @param message FieldOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.FieldOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for FieldOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace FieldOptions {

            /** Properties of a FieldOptions. */
            interface $Properties {

                /** FieldOptions ctype */
                ctype?: (google.protobuf.FieldOptions.CType|null);

                /** FieldOptions packed */
                packed?: (boolean|null);

                /** FieldOptions lazy */
                lazy?: (boolean|null);

                /** FieldOptions deprecated */
                deprecated?: (boolean|null);

                /** FieldOptions experimentalMapKey */
                experimentalMapKey?: (string|null);

                /** FieldOptions weak */
                weak?: (boolean|null);

                /** FieldOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** FieldOptions .org.jetbrains.kotlin.metadata.skipInComparison */
                ".org.jetbrains.kotlin.metadata.skipInComparison"?: (boolean|null);

                /** FieldOptions .org.jetbrains.kotlin.metadata.nameIdInTable */
                ".org.jetbrains.kotlin.metadata.nameIdInTable"?: (boolean|null);

                /** FieldOptions .org.jetbrains.kotlin.metadata.fqNameIdInTable */
                ".org.jetbrains.kotlin.metadata.fqNameIdInTable"?: (boolean|null);

                /** FieldOptions .org.jetbrains.kotlin.metadata.stringIdInTable */
                ".org.jetbrains.kotlin.metadata.stringIdInTable"?: (boolean|null);

                /** FieldOptions .org.jetbrains.kotlin.metadata.typeIdInTable */
                ".org.jetbrains.kotlin.metadata.typeIdInTable"?: (boolean|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a FieldOptions. */
            type $Shape = google.protobuf.FieldOptions.$Properties;

            /** CType enum. */
            enum CType {

                /** STRING value */
                STRING = 0,

                /** CORD value */
                CORD = 1,

                /** STRING_PIECE value */
                STRING_PIECE = 2
            }
        }

        /**
         * Properties of an EnumOptions.
         * @deprecated Use google.protobuf.EnumOptions.$Properties instead.
         */
        interface IEnumOptions extends google.protobuf.EnumOptions.$Properties {
        }

        /** Represents an EnumOptions. */
        class EnumOptions {

            /**
             * Constructs a new EnumOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.EnumOptions.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** EnumOptions allowAlias. */
            allowAlias: boolean;

            /** EnumOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes an EnumOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape} EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape} EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumOptions & google.protobuf.EnumOptions.$Shape;

            /**
             * Creates an EnumOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.EnumOptions;

            /**
             * Creates a plain object from an EnumOptions message. Also converts values to other types if specified.
             * @param message EnumOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.EnumOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for EnumOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace EnumOptions {

            /** Properties of an EnumOptions. */
            interface $Properties {

                /** EnumOptions allowAlias */
                allowAlias?: (boolean|null);

                /** EnumOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of an EnumOptions. */
            type $Shape = google.protobuf.EnumOptions.$Properties;
        }

        /**
         * Properties of an EnumValueOptions.
         * @deprecated Use google.protobuf.EnumValueOptions.$Properties instead.
         */
        interface IEnumValueOptions extends google.protobuf.EnumValueOptions.$Properties {
        }

        /** Represents an EnumValueOptions. */
        class EnumValueOptions {

            /**
             * Constructs a new EnumValueOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.EnumValueOptions.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** EnumValueOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape} EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape} EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueOptions & google.protobuf.EnumValueOptions.$Shape;

            /**
             * Creates an EnumValueOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueOptions;

            /**
             * Creates a plain object from an EnumValueOptions message. Also converts values to other types if specified.
             * @param message EnumValueOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.EnumValueOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for EnumValueOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace EnumValueOptions {

            /** Properties of an EnumValueOptions. */
            interface $Properties {

                /** EnumValueOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of an EnumValueOptions. */
            type $Shape = google.protobuf.EnumValueOptions.$Properties;
        }

        /**
         * Properties of a ServiceOptions.
         * @deprecated Use google.protobuf.ServiceOptions.$Properties instead.
         */
        interface IServiceOptions extends google.protobuf.ServiceOptions.$Properties {
        }

        /** Represents a ServiceOptions. */
        class ServiceOptions {

            /**
             * Constructs a new ServiceOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ServiceOptions.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** ServiceOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape} ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape} ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceOptions & google.protobuf.ServiceOptions.$Shape;

            /**
             * Creates a ServiceOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.ServiceOptions;

            /**
             * Creates a plain object from a ServiceOptions message. Also converts values to other types if specified.
             * @param message ServiceOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.ServiceOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for ServiceOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace ServiceOptions {

            /** Properties of a ServiceOptions. */
            interface $Properties {

                /** ServiceOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a ServiceOptions. */
            type $Shape = google.protobuf.ServiceOptions.$Properties;
        }

        /**
         * Properties of a MethodOptions.
         * @deprecated Use google.protobuf.MethodOptions.$Properties instead.
         */
        interface IMethodOptions extends google.protobuf.MethodOptions.$Properties {
        }

        /** Represents a MethodOptions. */
        class MethodOptions {

            /**
             * Constructs a new MethodOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.MethodOptions.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** MethodOptions uninterpretedOption. */
            uninterpretedOption: google.protobuf.UninterpretedOption.$Properties[];

            /**
             * Decodes a MethodOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape} MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape} MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodOptions & google.protobuf.MethodOptions.$Shape;

            /**
             * Creates a MethodOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodOptions
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.MethodOptions;

            /**
             * Creates a plain object from a MethodOptions message. Also converts values to other types if specified.
             * @param message MethodOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.MethodOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodOptions to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for MethodOptions
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace MethodOptions {

            /** Properties of a MethodOptions. */
            interface $Properties {

                /** MethodOptions uninterpretedOption */
                uninterpretedOption?: (google.protobuf.UninterpretedOption.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a MethodOptions. */
            type $Shape = google.protobuf.MethodOptions.$Properties;
        }

        /**
         * Properties of an UninterpretedOption.
         * @deprecated Use google.protobuf.UninterpretedOption.$Properties instead.
         */
        interface IUninterpretedOption extends google.protobuf.UninterpretedOption.$Properties {
        }

        /** Represents an UninterpretedOption. */
        class UninterpretedOption {

            /**
             * Constructs a new UninterpretedOption.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.UninterpretedOption.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** UninterpretedOption name. */
            name: google.protobuf.UninterpretedOption.NamePart.$Properties[];

            /** UninterpretedOption identifierValue. */
            identifierValue: string;

            /** UninterpretedOption positiveIntValue. */
            positiveIntValue: (number|Long);

            /** UninterpretedOption negativeIntValue. */
            negativeIntValue: (number|Long);

            /** UninterpretedOption doubleValue. */
            doubleValue: number;

            /** UninterpretedOption stringValue. */
            stringValue: Uint8Array;

            /** UninterpretedOption aggregateValue. */
            aggregateValue: string;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape} UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape} UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption & google.protobuf.UninterpretedOption.$Shape;

            /**
             * Creates an UninterpretedOption message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UninterpretedOption
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption;

            /**
             * Creates a plain object from an UninterpretedOption message. Also converts values to other types if specified.
             * @param message UninterpretedOption
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.UninterpretedOption, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UninterpretedOption to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for UninterpretedOption
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace UninterpretedOption {

            /** Properties of an UninterpretedOption. */
            interface $Properties {

                /** UninterpretedOption name */
                name?: (google.protobuf.UninterpretedOption.NamePart.$Properties[]|null);

                /** UninterpretedOption identifierValue */
                identifierValue?: (string|null);

                /** UninterpretedOption positiveIntValue */
                positiveIntValue?: (number|Long|null);

                /** UninterpretedOption negativeIntValue */
                negativeIntValue?: (number|Long|null);

                /** UninterpretedOption doubleValue */
                doubleValue?: (number|null);

                /** UninterpretedOption stringValue */
                stringValue?: (Uint8Array|null);

                /** UninterpretedOption aggregateValue */
                aggregateValue?: (string|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of an UninterpretedOption. */
            type $Shape = google.protobuf.UninterpretedOption.$Properties;

            /**
             * Properties of a NamePart.
             * @deprecated Use google.protobuf.UninterpretedOption.NamePart.$Properties instead.
             */
            interface INamePart extends google.protobuf.UninterpretedOption.NamePart.$Properties {
            }

            /** Represents a NamePart. */
            class NamePart {

                /**
                 * Constructs a new NamePart.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.UninterpretedOption.NamePart.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** NamePart namePart. */
                namePart: string;

                /** NamePart isExtension. */
                isExtension: boolean;

                /**
                 * Decodes a NamePart message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape} NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape;

                /**
                 * Decodes a NamePart message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape} NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption.NamePart & google.protobuf.UninterpretedOption.NamePart.$Shape;

                /**
                 * Creates a NamePart message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NamePart
                 */
                static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Creates a plain object from a NamePart message. Also converts values to other types if specified.
                 * @param message NamePart
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: google.protobuf.UninterpretedOption.NamePart, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NamePart to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for NamePart
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace NamePart {

                /** Properties of a NamePart. */
                interface $Properties {

                    /** NamePart namePart */
                    namePart: string;

                    /** NamePart isExtension */
                    isExtension: boolean;

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a NamePart. */
                type $Shape = google.protobuf.UninterpretedOption.NamePart.$Properties;
            }
        }

        /**
         * Properties of a SourceCodeInfo.
         * @deprecated Use google.protobuf.SourceCodeInfo.$Properties instead.
         */
        interface ISourceCodeInfo extends google.protobuf.SourceCodeInfo.$Properties {
        }

        /** Represents a SourceCodeInfo. */
        class SourceCodeInfo {

            /**
             * Constructs a new SourceCodeInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.SourceCodeInfo.$Properties);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];

            /** SourceCodeInfo location. */
            location: google.protobuf.SourceCodeInfo.Location.$Properties[];

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape} SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns {google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape} SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo & google.protobuf.SourceCodeInfo.$Shape;

            /**
             * Creates a SourceCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SourceCodeInfo
             */
            static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo;

            /**
             * Creates a plain object from a SourceCodeInfo message. Also converts values to other types if specified.
             * @param message SourceCodeInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            static toObject(message: google.protobuf.SourceCodeInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SourceCodeInfo to JSON.
             * @returns JSON object
             */
            toJSON(): { [k: string]: any };

            /**
             * Gets the type url for SourceCodeInfo
             * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns The type url
             */
            static getTypeUrl(prefix?: string): string;
        }

        namespace SourceCodeInfo {

            /** Properties of a SourceCodeInfo. */
            interface $Properties {

                /** SourceCodeInfo location */
                location?: (google.protobuf.SourceCodeInfo.Location.$Properties[]|null);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];
            }

            /** Shape of a SourceCodeInfo. */
            type $Shape = google.protobuf.SourceCodeInfo.$Properties;

            /**
             * Properties of a Location.
             * @deprecated Use google.protobuf.SourceCodeInfo.Location.$Properties instead.
             */
            interface ILocation extends google.protobuf.SourceCodeInfo.Location.$Properties {
            }

            /** Represents a Location. */
            class Location {

                /**
                 * Constructs a new Location.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.SourceCodeInfo.Location.$Properties);

                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: Uint8Array[];

                /** Location path. */
                path: number[];

                /** Location span. */
                span: number[];

                /** Location leadingComments. */
                leadingComments: string;

                /** Location trailingComments. */
                trailingComments: string;

                /**
                 * Decodes a Location message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape} Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape;

                /**
                 * Decodes a Location message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns {google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape} Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo.Location & google.protobuf.SourceCodeInfo.Location.$Shape;

                /**
                 * Creates a Location message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Location
                 */
                static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Creates a plain object from a Location message. Also converts values to other types if specified.
                 * @param message Location
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                static toObject(message: google.protobuf.SourceCodeInfo.Location, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Location to JSON.
                 * @returns JSON object
                 */
                toJSON(): { [k: string]: any };

                /**
                 * Gets the type url for Location
                 * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns The type url
                 */
                static getTypeUrl(prefix?: string): string;
            }

            namespace Location {

                /** Properties of a Location. */
                interface $Properties {

                    /** Location path */
                    path?: (number[]|null);

                    /** Location span */
                    span?: (number[]|null);

                    /** Location leadingComments */
                    leadingComments?: (string|null);

                    /** Location trailingComments */
                    trailingComments?: (string|null);

                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: Uint8Array[];
                }

                /** Shape of a Location. */
                type $Shape = google.protobuf.SourceCodeInfo.Location.$Properties;
            }
        }
    }
}
