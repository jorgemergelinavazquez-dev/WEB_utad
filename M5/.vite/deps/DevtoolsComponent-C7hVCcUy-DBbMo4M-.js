import { A as getPreferredColorScheme, h as createComponent, y as createMemo } from "./utils-D7iZi04l-8Cx_FMjq.js";
import { a as DevtoolsSubscriptionsProvider, c as PiPProvider, d as createLocalStorage, i as DevtoolsStateProvider, l as QueryDevtoolsContext, n as Devtools, o as I18nProvider, r as DevtoolsOfflineProvider, u as ThemeContext } from "./Devtools-CXcMqCPe-BbheMmuj.js";
// node_modules/@tanstack/query-devtools/build/DevtoolsComponent-C7hVCcUy.js
var DevtoolsComponent = (props) => {
	const [localStore, setLocalStore] = createLocalStorage({ prefix: "TanstackQueryDevtools" });
	const colorScheme = getPreferredColorScheme();
	const theme = createMemo(() => {
		const preference = props.theme || localStore.theme_preference || "system";
		if (preference !== "system") return preference;
		return colorScheme();
	});
	return createComponent(QueryDevtoolsContext.Provider, {
		value: props,
		get children() {
			return createComponent(DevtoolsStateProvider, { get children() {
				return createComponent(DevtoolsOfflineProvider, { get children() {
					return createComponent(DevtoolsSubscriptionsProvider, { get children() {
						return createComponent(PiPProvider, {
							localStore,
							setLocalStore,
							get children() {
								return createComponent(ThemeContext.Provider, {
									value: theme,
									get children() {
										return createComponent(I18nProvider, {
											locale: "en-US",
											get children() {
												return createComponent(Devtools, {
													localStore,
													setLocalStore
												});
											}
										});
									}
								});
							}
						});
					} });
				} });
			} });
		}
	});
};
export { DevtoolsComponent as default };
