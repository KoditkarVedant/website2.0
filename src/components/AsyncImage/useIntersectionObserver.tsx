import { useEffect } from 'react';

export const useIntersectionObserver = ({
    target,
    onIntesect,
    threshold = 0.1,
    rootMargin = "0px"
}: any) => {
    useEffect(() => {
        const current = target.current;
        if (!current) {
            return;
        }

        const observer = new IntersectionObserver(onIntesect, {
            rootMargin,
            threshold
        });

        observer.observe(current);

        return () => {
            observer.disconnect();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [target, threshold, rootMargin]);
};
