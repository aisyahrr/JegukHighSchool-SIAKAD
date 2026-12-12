import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

type FlashPayload = {
    toast?: FlashToast;
    success?: string | null;
    error?: string | null;
    warning?: string | null;
    info?: string | null;
};

type PageLike = {
    flash?: FlashPayload;
    props?: {
        flash?: FlashPayload;
    };
};

function resolveToast(flash: FlashPayload | undefined): FlashToast | undefined {
    if (!flash) {
        return undefined;
    }

    if (flash.toast) {
        return flash.toast;
    }

    if (flash.success) {
        return { type: 'success', message: flash.success };
    }

    if (flash.error) {
        return { type: 'error', message: flash.error };
    }

    if (flash.warning) {
        return { type: 'warning', message: flash.warning };
    }

    if (flash.info) {
        return { type: 'info', message: flash.info };
    }

    return undefined;
}

let lastShownKey = '';
let lastShownAt = 0;

function showFlashToast(flash: FlashPayload | undefined): void {
    const data = resolveToast(flash);

    if (!data) {
        return;
    }

    const key = `${data.type}:${data.message}`;
    const now = Date.now();

    if (key === lastShownKey && now - lastShownAt < 500) {
        return;
    }

    lastShownKey = key;
    lastShownAt = now;

    toast[data.type](data.message);
}

export function useFlashToast(): void {
    useEffect(() => {
        const offFlash = router.on('flash', (event) => {
            showFlashToast(event.detail.flash as FlashPayload | undefined);
        });

        const showPageFlash = (page: PageLike | undefined) => {
            if (!page) {
                return;
            }

            const flash =
                page.flash && Object.keys(page.flash).length > 0
                    ? page.flash
                    : page.props?.flash;

            showFlashToast(flash);
        };

        const offSuccess = router.on('success', (event) => {
            showPageFlash(event.detail.page as PageLike);
        });

        const offError = router.on('error', (event) => {
            showPageFlash(event.detail.page as PageLike | undefined);
        });

        return () => {
            offFlash();
            offSuccess();
            offError();
        };
    }, []);
}
