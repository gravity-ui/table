import type {Meta, StoryObj} from '@storybook/react-webpack5';

import {BaseTable} from '../index';

import {AdaptiveVirtualizationStory} from './stories/AdaptiveVirtualizationStory';
import {ColumnPinningStory} from './stories/ColumnPinningStory';
import {ColumnReorderingStory} from './stories/ColumnReorderingStory';
import {ColumnReorderingWithPinningStory} from './stories/ColumnReorderingWithPinningStory';
import {CustomRowStory} from './stories/CustomRowStory';
import {DefaultStory} from './stories/DefaultStory';
import {EmptyContentStory} from './stories/EmptyContentStory';
import {FilteringStory} from './stories/FilteringStory';
import {GroupingStory} from './stories/GroupingStory';
import {GroupingStory2} from './stories/GroupingStory2';
import {GroupingWithSelectionStory} from './stories/GroupingWithSelectionStory';
import {GroupingWithVirtualizationStory} from './stories/GroupingWithVirtualizationStory';
import {HeaderGroupsStory} from './stories/HeaderGroupsStory';
import {ReorderingStory} from './stories/ReorderingStory';
import {ReorderingTreeStory} from './stories/ReorderingTreeStory';
import {ReorderingTreeWithVirtualizationStory} from './stories/ReorderingTreeWithVirtualizationStory';
import {ReorderingWithVirtualizationStory} from './stories/ReorderingWithVirtualizationStory';
import {ResizingStory} from './stories/ResizingStory';
import {RowAndColumnReorderingStory} from './stories/RowAndColumnReorderingStory';
import {SortingStory} from './stories/SortingStory';
import {StickyHeaderStory} from './stories/StickyHeaderStory';
import {TreeStory} from './stories/TreeStory';
import {TreeWithGroupsStory} from './stories/TreeWithGroupsStory';
import {VirtualizationStory} from './stories/VirtualizationStory';
import {WindowVirtualizationStory} from './stories/WindowVirtualizationStory';
import {WithSelectionStory} from './stories/WithSelectionStory';
import {WithoutHeaderStory} from './stories/WithoutHeaderStory';

const meta: Meta<typeof BaseTable> = {
    title: 'BaseTable',
    component: BaseTable,
};

export default meta;

export const Default: StoryObj<typeof DefaultStory> = {
    render: DefaultStory,
};

export const WithoutHeader: StoryObj<typeof WithoutHeaderStory> = {
    render: WithoutHeaderStory,
};

export const HeaderGroups: StoryObj<typeof HeaderGroupsStory> = {
    render: HeaderGroupsStory,
};

export const WithSelection: StoryObj<typeof WithSelectionStory> = {
    render: WithSelectionStory,
};

export const Sorting: StoryObj<typeof SortingStory> = {
    render: SortingStory,
};

export const Filtering: StoryObj<typeof FilteringStory> = {
    render: FilteringStory,
};

export const Grouping: StoryObj<typeof GroupingStory> = {
    render: GroupingStory,
};

export const Grouping2: StoryObj<typeof GroupingStory2> = {
    render: GroupingStory2,
};

export const GroupingWithSelection: StoryObj<typeof GroupingWithSelectionStory> = {
    render: GroupingWithSelectionStory,
};

export const Tree: StoryObj<typeof TreeStory> = {
    render: TreeStory,
};

export const TreeWithGroups: StoryObj<typeof TreeWithGroupsStory> = {
    render: TreeWithGroupsStory,
};

export const Reordering: StoryObj<typeof ReorderingStory> = {
    render: ReorderingStory,
};

export const ReorderingWithoutDragHandle: StoryObj<typeof ReorderingStory> = {
    render: ReorderingStory,
    args: {
        dragWithoutHandle: true,
    },
};

export const ReorderingTree: StoryObj<typeof ReorderingTreeStory> = {
    render: ReorderingTreeStory,
};

export const HeavyTableWithTreeReorderingAndVirtualization: StoryObj<
    typeof ReorderingTreeWithVirtualizationStory
> = {
    name: 'Heavy table with tree reordering and virtualization',
    args: {autoScroll: true},
    render: ReorderingTreeWithVirtualizationStory,
    tags: ['browser-regression'],
};

export const ColumnReordering: StoryObj<typeof ColumnReorderingStory> = {
    render: ColumnReorderingStory,
    args: {reorderThreshold: 0},
    argTypes: {reorderThreshold: {control: {type: 'number', min: 0}}},
};

export const ColumnReorderingWithThreshold: StoryObj<typeof ColumnReorderingStory> = {
    ...ColumnReordering,
    args: {reorderThreshold: 40},
    tags: ['browser-regression'],
};

export const ColumnReorderingWithPinning: StoryObj<typeof ColumnReorderingWithPinningStory> = {
    render: ColumnReorderingWithPinningStory,
};

export const RowAndColumnReordering: StoryObj<typeof RowAndColumnReorderingStory> = {
    render: RowAndColumnReorderingStory,
};

export const Virtualization: StoryObj<typeof VirtualizationStory> = {
    render: VirtualizationStory,
};

export const HeavyTableWithAdaptiveVirtualization: StoryObj<typeof AdaptiveVirtualizationStory> = {
    name: 'Heavy table with adaptive virtualization',
    render: AdaptiveVirtualizationStory,
    tags: ['browser-regression'],
};

export const WindowVirtualization: StoryObj<typeof WindowVirtualizationStory> = {
    render: WindowVirtualizationStory,
};

export const GroupingWithVirtualization: StoryObj<typeof GroupingWithVirtualizationStory> = {
    render: GroupingWithVirtualizationStory,
};

export const ReorderingWithVirtualization: StoryObj<typeof ReorderingWithVirtualizationStory> = {
    render: ReorderingWithVirtualizationStory,
};

export const Resizing: StoryObj<typeof ResizingStory> = {
    render: ResizingStory,
};

export const ColumnPinning: StoryObj<typeof ColumnPinningStory> = {
    render: ColumnPinningStory,
};

export const StickyHeader: StoryObj<typeof StickyHeaderStory> = {
    render: StickyHeaderStory,
};

export const EmptyContent: StoryObj<typeof EmptyContentStory> = {
    render: EmptyContentStory,
};

export const CustomRow: StoryObj<typeof CustomRowStory> = {
    render: CustomRowStory,
};
