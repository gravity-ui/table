import type {CollisionDetection, DroppableContainer} from '@dnd-kit/core';
import {closestCenter} from '@dnd-kit/core';

type CollisionArgs = Parameters<CollisionDetection>[0];
type CollisionResult = ReturnType<CollisionDetection>;

function findEdgeTarget(args: CollisionArgs, movingRight: boolean, leadingEdge: number) {
    return args.droppableContainers.find((container) => {
        const rect = args.droppableRects.get(container.id);

        if (!rect) {
            return false;
        }

        return movingRight
            ? leadingEdge >= rect.left && leadingEdge < rect.right
            : leadingEdge > rect.left && leadingEdge <= rect.right;
    });
}

function findThresholdTarget(
    args: CollisionArgs,
    movingRight: boolean,
    leadingEdge: number,
    threshold: number,
) {
    let target: DroppableContainer | undefined;
    let closestDistance = Infinity;

    for (const container of args.droppableContainers) {
        const rect = args.droppableRects.get(container.id);

        if (!rect) {
            continue;
        }

        const overlap = movingRight ? leadingEdge - rect.left : rect.right - leadingEdge;

        // Keep the last threshold crossed, regardless of the order of the containers.
        const distance = overlap - Math.min(threshold, rect.width);

        if (distance >= 0 && distance < closestDistance) {
            target = container;
            closestDistance = distance;
        }
    }

    return target;
}

export function closestLeadingColumnEdge(args: CollisionArgs, threshold = 0): CollisionResult {
    const initialRect = args.active.rect.current.initial;
    // Droppable rects track horizontal scrolling while the drag overlay stays under the pointer.
    const origin =
        threshold > 0 ? (args.droppableRects.get(args.active.id) ?? initialRect) : initialRect;

    if (!origin) {
        return closestCenter(args);
    }

    const deltaX = args.collisionRect.left - origin.left;

    if (deltaX === 0) {
        return closestCenter(args);
    }

    const movingRight = deltaX > 0;
    const leadingEdge = movingRight ? args.collisionRect.right : args.collisionRect.left;
    const target =
        threshold > 0
            ? findThresholdTarget(args, movingRight, leadingEdge, threshold)
            : findEdgeTarget(args, movingRight, leadingEdge);

    if (!target) {
        return closestCenter(args);
    }

    return [
        {
            id: target.id,
            data: {
                droppableContainer: target,
                value: 0,
            },
        },
    ];
}
