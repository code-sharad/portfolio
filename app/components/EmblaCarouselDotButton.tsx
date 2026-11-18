import React, {
    ComponentPropsWithRef,
    useCallback,
    useSyncExternalStore
} from 'react'
import { EmblaCarouselType } from 'embla-carousel'

type UseDotButtonType = {
    selectedIndex: number
    scrollSnaps: number[]
    onDotButtonClick: (index: number) => void
}

export const useDotButton = (
    emblaApi: EmblaCarouselType | undefined
): UseDotButtonType => {
    // Embla is an external store: subscribe to its events and read snapshots
    // instead of copying its state into React state via an effect.
    const subscribe = useCallback(
        (onStoreChange: () => void) => {
            if (!emblaApi) return () => {}

            const handleChange = () => onStoreChange()
            emblaApi.on('select', handleChange).on('reInit', handleChange)

            return () => {
                emblaApi.off('select', handleChange).off('reInit', handleChange)
            }
        },
        [emblaApi]
    )

    const selectedIndex = useSyncExternalStore(
        subscribe,
        () => emblaApi?.selectedScrollSnap() ?? 0,
        () => 0
    )

    const snapCount = useSyncExternalStore(
        subscribe,
        () => emblaApi?.scrollSnapList().length ?? 0,
        () => 0
    )

    const onDotButtonClick = useCallback(
        (index: number) => {
            emblaApi?.scrollTo(index)
        },
        [emblaApi]
    )

    return {
        selectedIndex,
        scrollSnaps: Array.from({ length: snapCount }, (_, index) => index),
        onDotButtonClick
    }
}

type PropType = Omit<ComponentPropsWithRef<'button'>, 'ref'>

export const DotButton = (props: PropType) => {
    const { children, ...restProps } = props

    return (
        <button type="button" {...restProps}>
            {children}
        </button>
    )
}
