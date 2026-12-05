import * as React from 'react';

import {flexRender} from '@tanstack/react-table';

import type {Header} from '../../types/base';
import {
    getAriaSort,
    getCellStyles,
    getHeaderCellAriaColIndex,
    getHeaderCellClassModes,
} from '../../utils';
import type {BaseResizeHandleProps} from '../BaseResizeHandle';
import {BaseResizeHandle} from '../BaseResizeHandle';
import {BaseSort} from '../BaseSort';
import type {BaseSortIndicatorProps} from '../BaseSortIndicator';
import {BaseSortIndicator} from '../BaseSortIndicator';
import {b} from '../BaseTable/BaseTable.classname';

export interface BaseHeaderCellProps<TData, TValue> {
    className?:
        string | ((header: Header<TData, TValue>, parentHeader?: Header<TData, unknown>) => string);
    header: Header<TData, TValue>;
    parentHeader?: Header<TData, unknown>;
    renderHeaderCellContent?: (props: {header: Header<TData, TValue>}) => React.ReactNode;
    renderResizeHandle?: (props: BaseResizeHandleProps<TData, TValue>) => React.ReactNode;
    renderSortIndicator?: (props: BaseSortIndicatorProps<TData, TValue>) => React.ReactNode;
    resizeHandleClassName?: string;
    sortIndicatorClassName?: string;
    attributes?:
        | React.ThHTMLAttributes<HTMLTableCellElement>
        | ((
              header: Header<TData, TValue>,
              parentHeader?: Header<TData, unknown>,
          ) => React.ThHTMLAttributes<HTMLTableCellElement>);
}

export const BaseHeaderCell = React.forwardRef(
    <TData, TValue>(
        {
            className: classNameProp,
            header,
            parentHeader,
            renderHeaderCellContent,
            renderResizeHandle,
            renderSortIndicator,
            resizeHandleClassName,
            sortIndicatorClassName,
            attributes: attributesProp,
        }: BaseHeaderCellProps<TData, TValue>,
        ref: React.Ref<HTMLTableCellElement>,
    ) => {
        const attributes =
            typeof attributesProp === 'function'
                ? attributesProp(header, parentHeader)
                : attributesProp;

        const className =
            typeof classNameProp === 'function'
                ? classNameProp(header, parentHeader)
                : classNameProp;

        const rowSpan = header.isPlaceholder ? header.getLeafHeaders().length : 1;

        const renderIndicator = () => {
            const props = {header, className: b('sort-indicator', sortIndicatorClassName)};
            const indicator = renderSortIndicator ? (
                renderSortIndicator(props)
            ) : (
                <BaseSortIndicator {...props} />
            );

            if (indicator === null || indicator === undefined || typeof indicator === 'boolean') {
                return null;
            }

            return (
                <span className={b('sort-indicator-container')}>
                    <span className={b('sort-indicator-content')}>{indicator}</span>
                </span>
            );
        };

        const renderContent = () => {
            if (renderHeaderCellContent) {
                return renderHeaderCellContent({
                    header,
                });
            }

            return (
                <React.Fragment>
                    {header.column.getCanSort() ? (
                        <BaseSort header={header}>
                            <span className={b('sort-label')}>
                                {flexRender(header.column.columnDef.header, header.getContext())}
                            </span>
                            {renderIndicator()}
                        </BaseSort>
                    ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                    )}
                    {header.column.getCanResize() &&
                        (renderResizeHandle ? (
                            renderResizeHandle({
                                className: b('resize-handle', resizeHandleClassName),
                                header,
                            })
                        ) : (
                            <BaseResizeHandle
                                className={b('resize-handle', resizeHandleClassName)}
                                header={header}
                            />
                        ))}
                </React.Fragment>
            );
        };

        return (
            <th
                ref={ref}
                className={b('header-cell', getHeaderCellClassModes(header), className)}
                colSpan={header.colSpan > 1 ? header.colSpan : undefined}
                rowSpan={rowSpan > 1 ? rowSpan : undefined}
                aria-sort={getAriaSort(header.column.getIsSorted())}
                aria-colindex={getHeaderCellAriaColIndex(header)}
                {...attributes}
                style={getCellStyles(header, attributes?.style)}
            >
                {renderContent()}
            </th>
        );
    },
) as (<TData, TValue>(
    props: BaseHeaderCellProps<TData, TValue> & {ref?: React.Ref<HTMLTableCellElement>},
) => React.ReactElement) & {displayName: string};

BaseHeaderCell.displayName = 'BaseHeaderCell';
