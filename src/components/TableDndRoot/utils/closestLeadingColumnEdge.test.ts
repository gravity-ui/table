import {closestLeadingColumnEdge} from './closestLeadingColumnEdge';

function rect(left: number, width: number) {
    return {left, right: left + width, width, top: 0, bottom: 40, height: 40};
}

describe('closestLeadingColumnEdge', () => {
    const initial = rect(80, 100);
    const droppableRects = new Map([
        ['right', rect(180, 200)],
        ['left', rect(0, 80)],
        ['active', initial],
        ['last', rect(380, 60)],
    ]);
    const droppableContainers = Array.from(droppableRects, ([id, bounds]) => ({
        id,
        key: id,
        data: {current: {}},
        disabled: false,
        node: {current: null},
        rect: {current: bounds},
    }));

    function getTarget(
        offset: number,
        threshold?: number,
        layout = {droppableRects, droppableContainers},
    ) {
        const collisionRect = rect(initial.left + offset, initial.width);
        const [target] = closestLeadingColumnEdge(
            {
                active: {
                    id: 'active',
                    data: {current: {}},
                    rect: {current: {initial, translated: collisionRect}},
                },
                collisionRect,
                ...layout,
                pointerCoordinates: null,
            },
            threshold,
        );

        return target.id;
    }

    it('targets adjacent columns immediately by default', () => {
        expect(getTarget(-1)).toBe('left');
        expect(getTarget(1)).toBe('right');
        expect(getTarget(200, 0)).toBe('last');
    });

    it.each([
        [-40, 'left'],
        [-39, 'active'],
        [0, 'active'],
        [39, 'active'],
        [40, 'right'],
        [239, 'right'],
        [240, 'last'],
    ] as const)('applies a 40px threshold at offset %i', (offset, expected) => {
        expect(getTarget(offset, 40)).toBe(expected);
    });

    it('caps the threshold at the width of each column', () => {
        expect(getTarget(259, 120)).toBe('right');
        expect(getTarget(260, 120)).toBe('last');
    });

    it('treats a negative threshold as zero', () => {
        expect(getTarget(-1, -10)).toBe(getTarget(-1, 0));
        expect(getTarget(1, -10)).toBe(getTarget(1, 0));
    });

    it('restores the previous target when moving back across a threshold', () => {
        expect([240, 239, 39].map((offset) => getTarget(offset, 40))).toEqual([
            'last',
            'right',
            'active',
        ]);
    });

    it('skips columns that are not registered for reordering', () => {
        const layout = {
            droppableRects,
            droppableContainers: droppableContainers.filter(({id}) => id !== 'right'),
        };
        expect(getTarget(239, 40, layout)).toBe('active');
        expect(getTarget(240, 40, layout)).toBe('last');
    });

    it('skips unmeasured columns and falls back to the initial active rect', () => {
        const measured = new Map(droppableRects);
        measured.delete('active');
        measured.delete('right');
        expect(getTarget(240, 40, {droppableRects: measured, droppableContainers})).toBe('last');
    });

    it.each([
        [60, -20, 'right'],
        [-60, 20, 'left'],
        [40, 0, 'right'],
        [20, -20, 'active'],
    ] as const)(
        'uses the current column position after scrolling %i px with pointer offset %i',
        (scroll, offset, expected) => {
            const scrolled = new Map(
                Array.from(
                    droppableRects,
                    ([id, bounds]) => [id, rect(bounds.left - scroll, bounds.width)] as const,
                ),
            );
            expect(getTarget(offset, 40, {droppableRects: scrolled, droppableContainers})).toBe(
                expected,
            );
        },
    );
});
