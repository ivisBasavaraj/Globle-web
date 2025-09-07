const baseUrl = process.env.PUBLIC_URL
export const default_skin = "6"

export const popupType = {
    DELETE: "DELETE",
    LOGOUT: "LOGOUT"
}

export const formType = {
    LOGIN_CANDIDATE: "LOGIN_CANDIDATE",
    LOGIN_EMPLOYER: "LOGIN_EMPLOYER",
    LOGIN_ADMIN: "LOGIN_ADMIN"
}

export function publicUrlFor(path) {
    return baseUrl + "/assets/" + path;
}

export function loadScript(src, fromPublic) {
    return new Promise(function (resolve, reject) {
        try {
            var script = document.createElement('script');

            script.src = (
                fromPublic === undefined ||
                fromPublic == null ||
                fromPublic
            ) ? publicUrlFor(src) : src;

            script.addEventListener('load', function () {
                resolve();
            });
            script.addEventListener('error', function (e) {
                console.warn('Script failed to load:', script.src);
                resolve(); // Resolve instead of reject to prevent app crash
            });
            document.body.appendChild(script);
        } catch (error) {
            console.warn('Error loading script:', error);
            resolve(); // Resolve to prevent app crash
        }
    });
};

export function setMenuActive(currentpath, path) {
    return (currentpath === path) ? "active": "";
}

export function applyDefaultSkinStyle() {
    try {
        updateSkinStyle(default_skin, true, false);
    } catch (error) {
        console.warn('Error applying default skin style:', error);
    }
}

export function updateSkinStyle(skin, headerLogoLight, footerLogoLight) {
    try {
        var _skin_style = document.getElementById("skin_style");
        var _skin_header_logo = document.getElementById("skin_header_logo");
        var _skin_header_logo_light = document.getElementById("skin_header_logo_light");
        var _skin_footer_dark_logo = document.getElementById("skin_footer_dark_logo");
        var _skin_footer_light_logo = document.getElementById("skin_footer_light_logo");
        var _skin_page_logo = document.getElementById("skin_page_logo");
        var _skin_maintain_logo = document.getElementById("skin_maintain_logo");
        var _skin_header_inner_logo_12 = document.getElementById("skin_header_inner_logo_12");
        var _skin_header_inner_logo_15 = document.getElementById("skin_header_inner_logo_15");
        const _logo = publicUrlFor('images/skins-logo/logo-skin-' + skin + '.png');
        const _logo_light = publicUrlFor('images/logo-light-3.png');
        const _logo_white = publicUrlFor('images/logo-white.png');

        if (_skin_style)
            _skin_style.href = publicUrlFor('css/skins-type/skin-' + skin + '.css');

        if (_skin_header_logo)
            _skin_header_logo.src = _logo;

        if (_skin_header_logo_light) // initially light, on switcher change => it should change
            _skin_header_logo_light.src = headerLogoLight ? _logo_light : _logo;

        if (_skin_footer_dark_logo)
            _skin_footer_dark_logo.src = footerLogoLight ? _logo_white : publicUrlFor('images/skins-logo/logo-skin-' + skin + '-ftr.png');

        if (_skin_footer_light_logo)
            _skin_footer_light_logo.src = _logo;

        if (_skin_page_logo)
            _skin_page_logo.src = _logo;

        if (_skin_maintain_logo)
            _skin_maintain_logo.src = publicUrlFor('images/skins-logo/mainten-logo-' + skin + '.png');

        if (_skin_header_inner_logo_12)
            _skin_header_inner_logo_12.src = publicUrlFor('images/skins-logo/logo-all.png');

        if (_skin_header_inner_logo_15)
            _skin_header_inner_logo_15.src = publicUrlFor('images/skins-logo/logo-white.png');
    } catch (error) {
        console.warn('Error updating skin style:', error);
    }
}