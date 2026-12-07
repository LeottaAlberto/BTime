# Changelog

## [1.14.0](https://github.com/LeottaAlberto/BTime/compare/v1.13.0...v1.14.0) (2026-12-07)


### Features

* add duration resolution method to handle backend duration formats ([929e886](https://github.com/LeottaAlberto/BTime/commit/929e886865d06fdc7c5c5a616ca5228a8b49ae7b))
* add marking functionality for films with progress tracking and error handling ([90082c4](https://github.com/LeottaAlberto/BTime/commit/90082c4624c0072670733344c6f693afb80de48e))
* add maximum length validation for episode description ([1a364b3](https://github.com/LeottaAlberto/BTime/commit/1a364b3a8e9e710ecbd489bc4547780bf8902976))
* add progress tracking properties to MovieCard interface ([383cd35](https://github.com/LeottaAlberto/BTime/commit/383cd35246062b7c80955e74c7041ad0d5a47ab4))
* enhance episode title display with episode number ([c280aa4](https://github.com/LeottaAlberto/BTime/commit/c280aa41b44af41b9ccd8261f93b6863604291b7))
* enhance g-media-row component with marking and progress tracking for films ([da1c6d0](https://github.com/LeottaAlberto/BTime/commit/da1c6d0e3504d2cc54a26518a1b0dac23e8bee8f))
* enhance movie and episode progress tracking with completion status ([7ac4240](https://github.com/LeottaAlberto/BTime/commit/7ac4240b3822d1e1708bcc698a70c1322c2b367b))
* implement "Mark as Seen" functionality with progress tracking for episodes ([07f49a4](https://github.com/LeottaAlberto/BTime/commit/07f49a47c8aefe441046865a8fdee50134bf2e82))
* implement "Mark as Seen" functionality with progress tracking for films ([441d2f9](https://github.com/LeottaAlberto/BTime/commit/441d2f94fb837bd1a0dfb78db0dd2708a9abd948))
* implement marking functionality for episodes with progress tracking and error handling ([b2f8688](https://github.com/LeottaAlberto/BTime/commit/b2f868870dd68333a3052f9556d48a930a7fe4c5))
* refactor MovieCardRes class by removing unnecessary whitespace and maintaining property order ([a0f7986](https://github.com/LeottaAlberto/BTime/commit/a0f7986e0fe8979be929aa2190c7f30ecd383a1b))

## [1.13.0](https://github.com/LeottaAlberto/BTime/compare/v1.12.1...v1.13.0) (2026-12-03)


### Features

* add video preview functionality with timeline hover support ([9c0a96b](https://github.com/LeottaAlberto/BTime/commit/9c0a96b11aaf290cec37538e4741250a070c6c7b))

## [1.12.1](https://github.com/LeottaAlberto/BTime/compare/v1.12.0...v1.12.1) (2026-12-03)


### Bug Fixes

* notification bell z-index, compact layout and focus ring overflow ([19a4612](https://github.com/LeottaAlberto/BTime/commit/19a461260cd95a1c158889654170ed5f6d07d62f))

## [1.12.0](https://github.com/LeottaAlberto/BTime/compare/v1.11.0...v1.12.0) (2026-12-03)


### Features

* improve fullscreen handling for TV app and enhance focus management ([3f34cfb](https://github.com/LeottaAlberto/BTime/commit/3f34cfb49774973cdb5629a765a0e4eb363aa98c))

## [1.11.0](https://github.com/LeottaAlberto/BTime/compare/v1.10.0...v1.11.0) (2026-12-03)


### Features

* add fullscreen exit handling before navigation in toast component ([ac5b91a](https://github.com/LeottaAlberto/BTime/commit/ac5b91a3ff09a62d571d2fa7cb256f1364b0b0d6))
* enhance accessibility and focus styles for toast notifications ([d64e126](https://github.com/LeottaAlberto/BTime/commit/d64e1268d1d4ad1f876c762877e0e3dcc27c0338))
* enhance keyboard accessibility by preventing default space key behavior on interactive elements ([6d099c8](https://github.com/LeottaAlberto/BTime/commit/6d099c8f797dc6594611ac1c7ce5b6d69bc3010c))
* improve keyboard accessibility for notification interactions ([302833f](https://github.com/LeottaAlberto/BTime/commit/302833f116920f46c9f5e46c9a5749e9faa81690))
* replace copy button with g-button component for improved consistency ([a3cea8f](https://github.com/LeottaAlberto/BTime/commit/a3cea8f26d766b66443e64c084832d61a1a6183f))
* reposition notification bell within the main content area for improved layout ([2fc7409](https://github.com/LeottaAlberto/BTime/commit/2fc740974890c1e15fff35b586a0bd27ee63bd63))
* update z-index for controls overlay and enhance focus management for next episode button ([d45a586](https://github.com/LeottaAlberto/BTime/commit/d45a586203fce149990d7e8529b951d189abd897))

## [1.10.0](https://github.com/LeottaAlberto/BTime/compare/v1.9.2...v1.10.0) (2026-12-02)


### Features

* add "Friends" navigation item and update routing in GNavbarComponent ([2171fa4](https://github.com/LeottaAlberto/BTime/commit/2171fa44951740488708cd238dd9bf1fea008a8e))
* add ButtonPosition enum for button alignment options ([ef35ed0](https://github.com/LeottaAlberto/BTime/commit/ef35ed028a9f870c4a7d420f7a404109ffaeb1c7))
* add friend-related interfaces for user management and requests ([7b3e6ba](https://github.com/LeottaAlberto/BTime/commit/7b3e6ba113baa6c1492eddddbc12918a07dee5d8))
* add Friendship and Notification entities with configurations in AppDbContext ([7efa59c](https://github.com/LeottaAlberto/BTime/commit/7efa59c5be6f88128fe6d04739e0d75e782bb1b3))
* add functionality to join invited watch party rooms and handle alerts ([b3e9f94](https://github.com/LeottaAlberto/BTime/commit/b3e9f9490d91434bc63d1f3e329de7d9f9b02f28))
* add GFriendsComponent for managing friends, search functionality, and notifications ([b25a489](https://github.com/LeottaAlberto/BTime/commit/b25a4896cd4931c5cabcefb56a9b0f427a519339))
* add methods to get watch party status and invite friends to watch party ([06bba88](https://github.com/LeottaAlberto/BTime/commit/06bba8851bb8231ddffa254a46191a91cf5b555d))
* add notification bell component to dashboard ([c87d943](https://github.com/LeottaAlberto/BTime/commit/c87d943ece22375d2c39c33dd254b90036c236ba))
* add NotificationItem and NotificationsSummary interfaces for notification management ([21f47c7](https://github.com/LeottaAlberto/BTime/commit/21f47c75ddfe449d648846f4fe2537cd3e5e1569))
* add Notifications feature with controller, models, DTOs, and hub for managing user notifications ([1176ba1](https://github.com/LeottaAlberto/BTime/commit/1176ba1d2b72dae9f5b5afc630e472d1a3202f1d))
* add optional url property to AlertOptions interface ([02cf6d3](https://github.com/LeottaAlberto/BTime/commit/02cf6d30e9bfe6f2dce853df9e9cf539e36072b1))
* add RespondFriendRequestReq class for handling friend request responses ([069b936](https://github.com/LeottaAlberto/BTime/commit/069b9365c510293e3271c9f4404055d7a11677e7))
* add route for friends component in app.routes.ts ([6f2f0ad](https://github.com/LeottaAlberto/BTime/commit/6f2f0adcc449c28023d48007ba38376caaf06007))
* add SQL migration scripts for avatarUrl, friendships and notifications ([44e9ffc](https://github.com/LeottaAlberto/BTime/commit/44e9ffc7fcd00b1cca2de15d813b3595b6d705d2))
* add SQL script content inclusion for output and publish directories ([022ce04](https://github.com/LeottaAlberto/BTime/commit/022ce04bca0bd3b0d5b69d1b65cfc4343bece0ae))
* add url property to AlertService for optional alert links ([abf0d4f](https://github.com/LeottaAlberto/BTime/commit/abf0d4f89abaf315ecd6679a2dd05be78fdd6067))
* add UserSearchResultDto for representing user search results in friend management ([62d48ed](https://github.com/LeottaAlberto/BTime/commit/62d48ed4b3e87b508acaca4ccc77c8f6ee906b45))
* consolidate movie-related interfaces into a single file and remove obsolete ones ([94a2e51](https://github.com/LeottaAlberto/BTime/commit/94a2e517212409c510de9ddc792829903502735d))
* enhance GSearchInputComponent with dynamic placeholder and input handling ([39d2d7d](https://github.com/LeottaAlberto/BTime/commit/39d2d7d864b1e4006ac21d909311ebc50933beb5))
* enhance MovieController with watch party invitation and status retrieval features ([a1dd348](https://github.com/LeottaAlberto/BTime/commit/a1dd348b2e8e42ca424580a4d6cbe408655b15a7))
* enhance NotificationService to emit notification events and update unread count ([6a51f1b](https://github.com/LeottaAlberto/BTime/commit/6a51f1b3b24b9159cccc697b722e9b30afae6a4c))
* implement DbMigrationRunner to manage database migrations and track applied scripts ([03e2d3b](https://github.com/LeottaAlberto/BTime/commit/03e2d3b13f2d2c5286af5ecd4080ab9b3558537e))
* implement FriendsController and related models for managing friend requests and relationships ([0797957](https://github.com/LeottaAlberto/BTime/commit/079795728eb1d68c8d50db7146800884dfbd3e53))
* implement FriendService for managing friend-related operations ([1ab99a0](https://github.com/LeottaAlberto/BTime/commit/1ab99a0dc8c06c1ac821c2a6cd5eb3d1fece1d94))
* implement GNotificationBellComponent with notification handling and dropdown functionality ([52cb1f9](https://github.com/LeottaAlberto/BTime/commit/52cb1f96653853fd29aef5223e0b9e634e2a5471))
* implement NotificationService for managing notifications and real-time updates ([03561b3](https://github.com/LeottaAlberto/BTime/commit/03561b3a7e162b6218a71caee6bab515ecebbd05))
* implement watch party invitation feature and manage friends list ([c28d49e](https://github.com/LeottaAlberto/BTime/commit/c28d49e69f92aa779f2a329eb7a8d5e52eab47fe))
* include destination URL in notification alert ([23c7c5a](https://github.com/LeottaAlberto/BTime/commit/23c7c5a170e0daa87d24591251997be622e232fb))
* integrate NotificationService in GDashboardComponent for notification handling ([d62dd6d](https://github.com/LeottaAlberto/BTime/commit/d62dd6d6867f7470902793485f98b466f9b02b57))
* refactor import statements for login and register interfaces to streamline code structure ([8ed301d](https://github.com/LeottaAlberto/BTime/commit/8ed301d43fe74152bedd53789e7c8350a19b8d4b))
* remove notification bell component from top navigation bar ([3df928a](https://github.com/LeottaAlberto/BTime/commit/3df928a99ee56785f7abd3a5103e3bcedab8ef4b))
* rename customClass to internalClass in GButtonComponent for consistency ([6f6c0be](https://github.com/LeottaAlberto/BTime/commit/6f6c0be663cb0f69c6332e7114928728d731302b))
* reposition toast notification to top and enhance click handling for closing ([b973d89](https://github.com/LeottaAlberto/BTime/commit/b973d894b2f38157e52eb12fcb6157e70d06f158))
* update database migration logic to apply unexecuted SQL scripts securely ([031d604](https://github.com/LeottaAlberto/BTime/commit/031d604095365665a89848d5a988347c9cee5fd6))
* update GButtonComponent to support button direction and adjust default properties ([1da99bb](https://github.com/LeottaAlberto/BTime/commit/1da99bb1aa49f593b6414cd133db0de2c80a370c))
* update JWT token handling for SignalR hubs and map NotificationHub endpoint ([3e5d4d7](https://github.com/LeottaAlberto/BTime/commit/3e5d4d7e254eb390908c2024e2eed80d1582a08a))
* update notification bell component layout and add click outside to close functionality ([91b15a5](https://github.com/LeottaAlberto/BTime/commit/91b15a5bc6f3fc433754350f7f541b14a3ae3415))
* update watch party invitation logic to restrict invites to hosts and participants with control permissions ([3eb7dea](https://github.com/LeottaAlberto/BTime/commit/3eb7dea1047fdbb1c0a9c2c06579237f8faf4dac))


### Bug Fixes

* correct indentation in friend request handling and remove unnecessary blank line in GetRequestPending method ([de962a3](https://github.com/LeottaAlberto/BTime/commit/de962a3ec32bc021f4cb70de706a8983a9472035))
* use internalClass on notification bell Read All button ([544b6cf](https://github.com/LeottaAlberto/BTime/commit/544b6cff67906bb03a8eaba64aacf4bc57c5111b))

## [1.9.2](https://github.com/LeottaAlberto/BTime/compare/v1.9.1...v1.9.2) (2026-11-17)


### Bug Fixes

* update layout styles and improve scrolling behavior in dashboard component ([ac02d4e](https://github.com/LeottaAlberto/BTime/commit/ac02d4ef3efbb0cf5119d6f30ced46df6f374497))

## [1.9.1](https://github.com/LeottaAlberto/BTime/compare/v1.9.0...v1.9.1) (2026-11-17)


### Bug Fixes

* enhance focus navigation for Watch Party button in custom player component ([5584d11](https://github.com/LeottaAlberto/BTime/commit/5584d11e323b1a7ab412e518a63d0e1edca89931))
* enhance focus styles and accessibility for Watch Party input and button ([67cf822](https://github.com/LeottaAlberto/BTime/commit/67cf8220b92e7e22626d8124671e6e0bdf41603e))
* improve focus handling for player and cards in dashboard component ([80e5de5](https://github.com/LeottaAlberto/BTime/commit/80e5de5463b28c07d3a6834074d4d1a21805b4b5))
* update navbar styles and correct navigation label ([a522325](https://github.com/LeottaAlberto/BTime/commit/a522325504fab73681f91b9a4568cc29cd5a26b8))

## [1.9.0](https://github.com/LeottaAlberto/BTime/compare/v1.8.0...v1.9.0) (2026-11-12)


### Features

* add avatar URL handling in AuthService; update and remove avatar from local storage on login and logout ([8177dd0](https://github.com/LeottaAlberto/BTime/commit/8177dd0b162b3f1b3deccf5e819d8af8c2268341))
* add route for user profile component ([d773785](https://github.com/LeottaAlberto/BTime/commit/d773785e7c58b7ce8ff8bc47ed4c56a0d279377a))
* add update and delete functionality for movies, series, seasons, episodes, and tags; enhance video duration extraction ([fb594ac](https://github.com/LeottaAlberto/BTime/commit/fb594ac612e3660c0123e9f6a6ce9f285ce7c530))
* add update and delete functionality for tags, movies, series, seasons, and episodes ([5769e7f](https://github.com/LeottaAlberto/BTime/commit/5769e7f5b7a902dbc11c0eb4ec986194ca4ef7ec))
* add user profile interfaces for profile management and sensitive changes ([2293721](https://github.com/LeottaAlberto/BTime/commit/2293721520c94fd17a38ad966d846912a3978af3))
* enhance navbar with user profile avatar handling and navigation updates ([55049c9](https://github.com/LeottaAlberto/BTime/commit/55049c91f252620fb8a1f27392570f8f729eaaf2))
* implement user profile component with avatar upload and profile management features ([288b531](https://github.com/LeottaAlberto/BTime/commit/288b53177fe38d8396534eaf52245cf29ce0e752))
* implement user profile management; add avatar upload and update functionality; integrate email service for notifications ([9b4c8e1](https://github.com/LeottaAlberto/BTime/commit/9b4c8e1deac0f77689ebd283e076815e96e00ab8))
* implement user service with profile management, avatar upload, and sensitive change handling ([bd36b4f](https://github.com/LeottaAlberto/BTime/commit/bd36b4fa3007b6a063c9880989b6a43fa02b1ff9))


### Bug Fixes

* correct syntax in LoginResponse interface; ensure proper formatting for email and role properties ([6c992f1](https://github.com/LeottaAlberto/BTime/commit/6c992f173430bfbc79df6700a09617f8498db04f))
* update applicationUrl in launchSettings.json to use 0.0.0.0 for development profiles ([f91b796](https://github.com/LeottaAlberto/BTime/commit/f91b79666d81ff79f17c239ed0754e7d35936f96))
* update mutation observer to exclude profile route from auto-focus logic ([8df1e4d](https://github.com/LeottaAlberto/BTime/commit/8df1e4dcfcee7a65c70d791b4f3f71b98a6041a2))

## [1.8.0](https://github.com/LeottaAlberto/BTime/compare/v1.7.0...v1.8.0) (2026-11-12)


### Features

* enhance episode navigation and media control in Watch Party functionality ([0469248](https://github.com/LeottaAlberto/BTime/commit/0469248ae16fc90da0d1ab9f8905cc2cc904ac07))
* enhance episode navigation with next episode button and media change handling ([a5652c2](https://github.com/LeottaAlberto/BTime/commit/a5652c249c9ce2c00a29600140cb0944a8d6aae8))

## [1.7.0](https://github.com/LeottaAlberto/BTime/compare/v1.6.0...v1.7.0) (2026-11-12)


### Features

* add GetFilmById endpoint and corresponding service method for film details retrieval ([3899ad0](https://github.com/LeottaAlberto/BTime/commit/3899ad0a07b6e9793736308e447b0911654e1299))
* enhance GResumeCardComponent to handle media type and resume seconds in navigation ([70f3a1d](https://github.com/LeottaAlberto/BTime/commit/70f3a1d65fdf1f68d89cbe006ab3459a20af5dcc))
* enhance Watch Party functionality with media type handling and UI improvements ([37f2a31](https://github.com/LeottaAlberto/BTime/commit/37f2a317cbbc1fd24abc74676124eb1b3b4de7dc))
* update GPosterCardComponent to improve navigation logic for media details and player ([3c203a8](https://github.com/LeottaAlberto/BTime/commit/3c203a89edae24eb30d96392a023c1619aefbfd6))
* update start script to bind to all network interfaces and add @microsoft/signalr dependency ([24c63b9](https://github.com/LeottaAlberto/BTime/commit/24c63b92bfe589f9d6ec8c75d433c47b7b5be3e0))

## [1.6.0](https://github.com/LeottaAlberto/BTime/compare/v1.5.0...v1.6.0) (2026-11-10)


### Features

* implement Watch Party functionality with interfaces and service integration ([a66e115](https://github.com/LeottaAlberto/BTime/commit/a66e115671215eaeba63f3647714b376e40d9888))

## [1.5.0](https://github.com/LeottaAlberto/BTime/compare/v1.4.0...v1.5.0) (2026-11-10)


### Features

* add SKIP_LOADING context token and update interceptors for loading behavior ([833e5b8](https://github.com/LeottaAlberto/BTime/commit/833e5b8436d5a604114a153f03710c1e5c07bad7))
* implement Watch Party service and hub for real-time video synchronization ([e5820c4](https://github.com/LeottaAlberto/BTime/commit/e5820c42836be6804b1b98cad48f395966e63094))
* update auth interceptor to skip loading for background requests and modify QR session methods to use SKIP_LOADING context ([1ba3e52](https://github.com/LeottaAlberto/BTime/commit/1ba3e52a3c8c6f92c0f793d8138325b3bda7e47c))

## [1.4.0](https://github.com/LeottaAlberto/BTime/compare/v1.3.0...v1.4.0) (2026-11-08)


### Features

* add global exception handler for consistent error responses ([049903d](https://github.com/LeottaAlberto/BTime/commit/049903d19750fda18dcaf3a2c26082ca14a3f923))

## [1.3.0](https://github.com/LeottaAlberto/BTime/compare/v1.2.0...v1.3.0) (2026-11-08)


### Features

* add 'wallpapers' subdirectory to media upload structure ([41c7764](https://github.com/LeottaAlberto/BTime/commit/41c7764338032060132aa828720f1b6257dc1ae6))
* add GEpisodeCardComponent with template, styles, and tests ([f60cdd2](https://github.com/LeottaAlberto/BTime/commit/f60cdd232e264996852bc777de5b5b823c7f7412))
* add GSeasonTabComponent with template, styles, and tests ([4eb63f3](https://github.com/LeottaAlberto/BTime/commit/4eb63f30aa5475979b4f5c456530c939704caa97))
* add new shared components including GPhotos, GAction, GButton, GFormInput, GGlobalError, GLoadingScreen, GPill, GSearchInput, GShowMessage, GShowToast, GTag, and GTitle ([d1d0364](https://github.com/LeottaAlberto/BTime/commit/d1d0364e8c64d3e9aff9d6424da0c6c9c04e221b))
* add support for episode resume functionality with stoppedAtSeconds input ([98fbce6](https://github.com/LeottaAlberto/BTime/commit/98fbce6609921bf83f24bf9ad1664e8ef33e138e))
* enhance episode tracking with progress and completion status in movie components ([cc2ddd3](https://github.com/LeottaAlberto/BTime/commit/cc2ddd320d57774d1518456af0fb54671a7be720))
* implement GEpisodeCardComponent with episode details, play functionality, and styles ([06b5020](https://github.com/LeottaAlberto/BTime/commit/06b50209befb5dbeaa4150c3fc3fd96815487166))
* implement GSeasonTabComponent with button functionality and styles ([78c65dc](https://github.com/LeottaAlberto/BTime/commit/78c65dc83364a946364bb49d6481b7fd57d8ce34))
* implement save progress functionality for movies and episodes ([b897110](https://github.com/LeottaAlberto/BTime/commit/b8971106c6132061cfd2532eaa905aa5f9d2489f))
* replace season buttons and episode details with GSeasonTabComponent and GEpisodeCardComponent ([8b8c898](https://github.com/LeottaAlberto/BTime/commit/8b8c898b84accc440dc8332d6f0e0af7413aeaa5))

## [1.2.0](https://github.com/LeottaAlberto/BTime/compare/v1.1.0...v1.2.0) (2026-11-08)


### Features

* add g-form-input component with template, styles, and unit tests ([ca919a5](https://github.com/LeottaAlberto/BTime/commit/ca919a5d8287299418f27bc0e1843ced00ee490f))
* add g-player-btn component with template, styles, and unit tests ([da53b54](https://github.com/LeottaAlberto/BTime/commit/da53b5474cfd94020746add3e58954dad1a41e6e))
* add g-register component with template, styles, and unit tests ([70b8fba](https://github.com/LeottaAlberto/BTime/commit/70b8fba8c2059c582f31f842efb442d851b6bba7))
* add g-title component with template, styles, and unit tests ([311c25a](https://github.com/LeottaAlberto/BTime/commit/311c25abbeb6396244c1329969e9deda480e2daf))
* add register method to AuthService for user registration ([8df8212](https://github.com/LeottaAlberto/BTime/commit/8df8212ce1ca62591531493a8f0cf0ec982d2a50))
* add registration route and integrate GRegisterComponent ([88e7277](https://github.com/LeottaAlberto/BTime/commit/88e727721ebc50c90943d8249d75edaf7531879d))
* enhance g-custom-player component with autoplay and playsinline attributes, and add keydown event listener for user activity ([e28decb](https://github.com/LeottaAlberto/BTime/commit/e28decbb3044664e9ace57b2a2be8dd95d497243))
* enhance g-form-input component with input handling, password visibility toggle, and styling adjustments ([a059588](https://github.com/LeottaAlberto/BTime/commit/a05958831b8c6df2dc5c20abfd491ca8134c4e5e))
* implement g-button component with dynamic properties, event handling, and loading state ([a908c12](https://github.com/LeottaAlberto/BTime/commit/a908c12983a147bcd63ca2a9adfa0b6b5d75afcd))
* implement registration component with form inputs, validation, and submission logic ([e5711d8](https://github.com/LeottaAlberto/BTime/commit/e5711d8e56c6390447db94fdfc8a4a8011edadb6))
* update g-login component with enhanced layout and integrate g-form-input and g-button components ([6fc0596](https://github.com/LeottaAlberto/BTime/commit/6fc0596dc1fb7a074f725ae71fa3a5d9d2ed9210))
* update g-title component with new layout and structure ([efe8a9e](https://github.com/LeottaAlberto/BTime/commit/efe8a9eb440d913ff3db45c0c20c97a1d4be5450))


### Bug Fixes

* **docker-compose.yml:** change admin email ([f3724b1](https://github.com/LeottaAlberto/BTime/commit/f3724b18cecbf2dcbd37c606722cd703d4da9db1))

## [1.1.0](https://github.com/LeottaAlberto/BTime/compare/v1.0.0...v1.1.0) (2026-11-03)


### Features

* implement custom video player component with enhanced controls and functionality ([9d7da19](https://github.com/LeottaAlberto/BTime/commit/9d7da1985b73091cbcb9b00216eb21ac6a29516d))
* refactor g-custom-player component to use viewChild and improve accessibility with button elements ([4a08137](https://github.com/LeottaAlberto/BTime/commit/4a0813799f070151b0f8e704fcba52d74d03f63c))

## 1.0.0 (2026-11-02)


### Features

* add Dockerfile for build and runtime phases of BTime.Api ([9ca7d25](https://github.com/LeottaAlberto/BTime/commit/9ca7d25525d7fa1394612acaf2c05d9b4e668167))
* add GAdminComponent for managing movies, series, seasons, and episodes with comprehensive form handling and file uploads ([87df84b](https://github.com/LeottaAlberto/BTime/commit/87df84b3a3b274943f55090cc5288261aa7782af))
* add GCustomPlayerComponent with template and styles ([d5327d4](https://github.com/LeottaAlberto/BTime/commit/d5327d4b97e9d2ef7549dff5b7d28cb89a306877))
* add getEpisodeById method to retrieve episode details by ID ([48202db](https://github.com/LeottaAlberto/BTime/commit/48202db4f5e47ce12eda0abc463f2e383f45fc8e))
* add GetEpisodeById method to retrieve episode details by ID ([7c19a2a](https://github.com/LeottaAlberto/BTime/commit/7c19a2a9d2c2a319f3d57067483c1bac4792c2c1))
* add getSeriesDetail method to fetch series details by ID ([424c4cd](https://github.com/LeottaAlberto/BTime/commit/424c4cdc78e295631269bebac8a1714e4a1a9e15))
* add GMediaDetailComponent with initial template, styles, and tests ([cdab8e8](https://github.com/LeottaAlberto/BTime/commit/cdab8e8731be124f005163d0d92061461cbea241))
* add GWatchPlayerComponent with template and styles ([b0a1312](https://github.com/LeottaAlberto/BTime/commit/b0a1312b6943c031e8f6b94d17446570ec00d511))
* add interfaces for SeriesDetail, SeasonDetail, and EpisodeDetail ([e3cc699](https://github.com/LeottaAlberto/BTime/commit/e3cc6995b297306e6d7581a7d133a6411042666f))
* add keyboard navigation support for dashboard components ([869e482](https://github.com/LeottaAlberto/BTime/commit/869e482c033ee54a8a893a86fcc1970fd40f89c6))
* add playEpisode method to navigate to episode playback ([8403742](https://github.com/LeottaAlberto/BTime/commit/840374248ba83eea49713835f2e54274d639e9d4))
* add routes for media details in movies section ([8e45d41](https://github.com/LeottaAlberto/BTime/commit/8e45d410d7abd23db853acaa04c5a5fa2b704997))
* add SeriesDetailRes, SeasonDetailRes, and EpisodeDetailRes classes for media details ([78f4a1f](https://github.com/LeottaAlberto/BTime/commit/78f4a1f2b39594f1b3a24daeab6551992c9c2279))
* **admin:** add CreateEpisodeReq class for episode creation requests ([5a590cd](https://github.com/LeottaAlberto/BTime/commit/5a590cd6b8f6fe184dfb8ea3b1a9ef74998857d0))
* **admin:** add CreateMovieReq class for movie creation requests ([9dad7f8](https://github.com/LeottaAlberto/BTime/commit/9dad7f84832162620cbde5d68afc25bd92f8ce81))
* **admin:** add CreateSeasonReq class for season creation requests ([0b32c48](https://github.com/LeottaAlberto/BTime/commit/0b32c4835359474860db75431ee591de00115209))
* **admin:** add CreateSeriesReq class for series creation requests ([91377c8](https://github.com/LeottaAlberto/BTime/commit/91377c87c2fb0bac364566072b22c9a458639016))
* **admin:** add CreateTagReq class for tag creation requests ([c2dd550](https://github.com/LeottaAlberto/BTime/commit/c2dd550367945a47174a77486c96a92293599a33))
* **admin:** add interfaces for movie, series, season, and episode management ([804028a](https://github.com/LeottaAlberto/BTime/commit/804028a00b9e8a237f6583f69478a5d794de2048))
* **admin:** implement AdminMovieController for managing movies, series, and episodes ([510d249](https://github.com/LeottaAlberto/BTime/commit/510d24985295dbb66382d082bce1cbb3dbcf0c48))
* **admin:** implement AdminService for managing movies, series, and episodes ([6499bf8](https://github.com/LeottaAlberto/BTime/commit/6499bf858ac06d06c9ac36fdbbd9cb39204e64df))
* **alert-options:** add AlertOptions interface for alert configuration ([1c7e323](https://github.com/LeottaAlberto/BTime/commit/1c7e323906a14ec6e105dac74ac5f2823e43ac34))
* **alert-service:** implement AlertService for managing alert display and behavior ([92a85ed](https://github.com/LeottaAlberto/BTime/commit/92a85ed12bb6337e1c903e1fdb169fc33e296f42))
* **app.config:** add HTTP client provider to application configuration ([0ba6f1d](https://github.com/LeottaAlberto/BTime/commit/0ba6f1d3d971eaf440589df60105c35f61975868))
* **app.config:** replace HTTP client fetch with interceptor for enhanced request handling ([b094dca](https://github.com/LeottaAlberto/BTime/commit/b094dca9e0e67d05b8b96c6ddb9c04b0be3fccc6))
* **app:** add errorInterceptor to HTTP client for enhanced error handling ([8519ef5](https://github.com/LeottaAlberto/BTime/commit/8519ef51dc583d741197c6d0492ef89df87f2e4b))
* **app:** add GGlobalErrorComponent to app component for global error handling ([8813f6f](https://github.com/LeottaAlberto/BTime/commit/8813f6fbf6b5c336e4c1bdb630152179bed62ab8))
* **App:** integrate GLoginComponent into the main app structure ([6a8b9fa](https://github.com/LeottaAlberto/BTime/commit/6a8b9fa5549ee8f849bf8f91c1636c72076f4c66))
* **app:** remove GLoginComponent from app structure and update routing ([4732bd9](https://github.com/LeottaAlberto/BTime/commit/4732bd9894e3d9c922a4ba5de387489ad75f3740))
* **appsettings:** set connections String ([2401333](https://github.com/LeottaAlberto/BTime/commit/2401333fc7bff41efc9ce22ce84ae3e8bcec7e69))
* **app:** update app component to include GLoadingScreen for improved loading state management ([d1c08c0](https://github.com/LeottaAlberto/BTime/commit/d1c08c029d8d87df31a8b9ada37788889d318fc5))
* **auth.guard:** implement authentication guard for route protection ([66882ca](https://github.com/LeottaAlberto/BTime/commit/66882ca79559ca23ca8e4feedb91cd67e3b73b16))
* **auth.interceptor:** enhance error handling and implement token refresh logic ([a173636](https://github.com/LeottaAlberto/BTime/commit/a1736361e504054a31748ef8fb6efc723152ed26))
* **auth.interceptor:** enhance loading behavior with LoadingService integration ([02ffc2f](https://github.com/LeottaAlberto/BTime/commit/02ffc2f7a76a9671070e7c694f6e5a58a5d17718))
* **auth.interceptor:** implement HTTP interceptor for authorization token handling ([2a0224f](https://github.com/LeottaAlberto/BTime/commit/2a0224fa28bf3f1c6694dac0058bae6d3c5954dd))
* **auth.service:** prevent server-side crashes by returning null in token retrieval methods ([f3180b4](https://github.com/LeottaAlberto/BTime/commit/f3180b45ac3546202f7827b680c8dcf67992e2bb))
* **auth.service:** refactor token handling and improve JWT validation logic ([9028548](https://github.com/LeottaAlberto/BTime/commit/90285482bec5294fc68fa15249b03c53fdd74ebe))
* **auth:** add computed property for admin role check ([3164cdd](https://github.com/LeottaAlberto/BTime/commit/3164cddf6d9c2e71682f4e558cc4642b5b05aa31))
* **AuthControlelr:** add login and register API ([5778c34](https://github.com/LeottaAlberto/BTime/commit/5778c3470a14e34e1d863f044571885c70d3d8c7))
* **AuthController:** implement refresh token functionality and update login response ([a43a248](https://github.com/LeottaAlberto/BTime/commit/a43a2487a564c41b2d3747ea7eee032588aa51be))
* **auth:** enhance refresh token generation to include IP address and device information ([00322dd](https://github.com/LeottaAlberto/BTime/commit/00322dd56f9b0232079ebf999ec62aa5c4089861))
* **auth:** implement adminGuard for access control based on user role ([1bc213f](https://github.com/LeottaAlberto/BTime/commit/1bc213f0b18c6cefd86ce929b0c8b081d27c3f6d))
* **Auth:** implement authentication service, guard, and interfaces for login and token management ([8032e38](https://github.com/LeottaAlberto/BTime/commit/8032e38e31a1773f344b8bcdce433e2d58f748f5))
* **AuthService:** standardize casing for user token properties and update API endpoints ([184a3fc](https://github.com/LeottaAlberto/BTime/commit/184a3fc54df2bd8ab1c618dd39ed0048953514d4))
* **auth:** update API endpoints to use environment variables for configuration ([48a5550](https://github.com/LeottaAlberto/BTime/commit/48a5550af31ffe2637020c22042122e9acad0958))
* **auth:** update login request and refresh token response structure ([92e1b49](https://github.com/LeottaAlberto/BTime/commit/92e1b49a624023e029c7130390d4f2321cf4efa9))
* **BTime.Api.csproj:** update csproj ([e623048](https://github.com/LeottaAlberto/BTime/commit/e623048b42e265d53c0930f43f95420fb2838065))
* **dashboard-controller:** add DashboardController with GetDashMenu endpoint for module retrieval ([8b4dc45](https://github.com/LeottaAlberto/BTime/commit/8b4dc455ebbf2e43d9e9d37bf909ae58efb65f67))
* **dashboard-service:** refactor loadUser method to loadDashMenu for dashboard data retrieval ([88b15ea](https://github.com/LeottaAlberto/BTime/commit/88b15ea398e6632f771f465b5ec07dff678c0dab))
* **dashboard:** add DashboardService for user data management ([e6c2dfe](https://github.com/LeottaAlberto/BTime/commit/e6c2dfebcaa8f8c04a2abe1253cf298d4beae6b2))
* **dashboard:** add loadMovieBanner method and movieBanner signal for hero banner data ([6a2d221](https://github.com/LeottaAlberto/BTime/commit/6a2d221555d6c901b3919d44095ccb2f644186ed))
* **dashboard:** create DashboardService for managing dashboard data and movie banners ([36cf6f3](https://github.com/LeottaAlberto/BTime/commit/36cf6f3601374b5847acf364084a4e8da69ef0ed))
* **dashItem:** create DashItem interface for dashboard item representation ([1360c91](https://github.com/LeottaAlberto/BTime/commit/1360c91a2abcbe1fc1afbd981132fac1afcb0023))
* **database:** add series, seasons, and episodes models with relationships ([d5d8446](https://github.com/LeottaAlberto/BTime/commit/d5d8446dc66d31f261a922672d3f44af30e9f90d))
* **dependencies:** add jwt-decode and primeicons packages ([6d4b30c](https://github.com/LeottaAlberto/BTime/commit/6d4b30c73a022a1439d3c9ea9212b9970a638b28))
* enhance accessibility and focus styles across various components ([236ac3e](https://github.com/LeottaAlberto/BTime/commit/236ac3ec49fa7ee2dd4cf80427711f0e27473833))
* enhance device detection for TV and Desktop clients in login component ([f31db07](https://github.com/LeottaAlberto/BTime/commit/f31db07a247a2053fd591bed1b23432d53882d44))
* enhance file upload handling with reverse proxy support and MIME type configuration ([1b79072](https://github.com/LeottaAlberto/BTime/commit/1b79072a374ba8fb87ea9bcef9b72c359e115b9e))
* enhance keyboard navigation and accessibility across various components ([97a25e4](https://github.com/LeottaAlberto/BTime/commit/97a25e47e6a80ce94e5e75c73da5be9ab96d4235))
* enhance keyboard navigation support for various TV platforms ([7e08cca](https://github.com/LeottaAlberto/BTime/commit/7e08cca20e6f17034c62fae0c7e88f664ba876a9))
* enhance QR login service to prioritize local and Tailscale IP addresses; update environment API URL retrieval method ([e4321c4](https://github.com/LeottaAlberto/BTime/commit/e4321c43cfd4801eb430821093a6b9292a9bb55c))
* enhance router configuration by adding component input binding ([d330370](https://github.com/LeottaAlberto/BTime/commit/d3303702cc71412c5a81c2e61acadb6fadde328c))
* **error-interceptor:** implement error interceptor for structured error handling ([6f35162](https://github.com/LeottaAlberto/BTime/commit/6f35162c7cd8bbb80b68db53cfa922207ae5b094))
* fix duplicate route for media details and ensure correct loading of watch player component ([9a1fd5f](https://github.com/LeottaAlberto/BTime/commit/9a1fd5fda091ccdf62a4e6fc3b672a386fcd39bc))
* **g-action:** add GActionComponent with HTML, CSS, and unit tests ([ded8dba](https://github.com/LeottaAlberto/BTime/commit/ded8dbaf6dd7ea2ee9a0511c6161cf4607ce7483))
* **g-button:** add GButtonComponent with HTML, CSS, and unit tests ([ebe0f2b](https://github.com/LeottaAlberto/BTime/commit/ebe0f2b7793075aaf7be2fa0b02c45a9cc2f05b2))
* **g-category-filter-group:** add GCategoryFilterGroupComponent with HTML, CSS, and unit tests ([66c3590](https://github.com/LeottaAlberto/BTime/commit/66c35907495923fbcf4c1ec1f70b651db99289e7))
* **g-category-filter-group:** implement category filter layout with options ([f86dbee](https://github.com/LeottaAlberto/BTime/commit/f86dbeed9cac34b80bbeaf26fe8760840c020093))
* **g-cloud, g-movies, g-photos:** add components with HTML, CSS, and unit tests ([f581c65](https://github.com/LeottaAlberto/BTime/commit/f581c65301a5ba3d6160be00a457b25acae2cadf))
* **g-cloud:** add GCloud component with HTML, CSS, and unit tests ([5eadbe4](https://github.com/LeottaAlberto/BTime/commit/5eadbe4c2825be0629cdfc7bd9e51e3e0b74d57b))
* **g-dash-card:** add GDashCardComponent with HTML, CSS, and unit tests ([5003c99](https://github.com/LeottaAlberto/BTime/commit/5003c99e885fdfc62cf242635455e1a528d4704e))
* **g-dash-card:** implement GDashCardComponent with dynamic content and styling ([dc6146e](https://github.com/LeottaAlberto/BTime/commit/dc6146e9be15df588cfcfadac00d9048553d675e))
* **g-dash-card:** integrate router for navigation and initialize route input ([7549d02](https://github.com/LeottaAlberto/BTime/commit/7549d020b6eb4606ad4d91f69661cfa3e606e151))
* **g-dash-overview:** add GDashOverview component with HTML, CSS, and TypeScript ([7e9cd4f](https://github.com/LeottaAlberto/BTime/commit/7e9cd4f4cfb10bdceaa99a74316ca353aabbe5c7))
* **g-dashboard:** add initial component files with template, styles, and tests ([6d1225c](https://github.com/LeottaAlberto/BTime/commit/6d1225cb97b38c27fdb756dd98b7e4bae771fd45))
* **g-dashboard:** add scrollbar styling to main content area ([432b697](https://github.com/LeottaAlberto/BTime/commit/432b697254a76441ac872cec7863adf36aa63f99))
* **g-dashboard:** enhance dashboard layout and implement dynamic card rendering ([7ab1bf8](https://github.com/LeottaAlberto/BTime/commit/7ab1bf82e210602efc1d79ef9fc52e5f117f40d1))
* **g-dashboard:** update GDashboardComponent to include GNavbarComponent in the template ([2869ade](https://github.com/LeottaAlberto/BTime/commit/2869ade30d9adfee158f01fbe6e78cae8e6ed536))
* **g-global-error:** add GGlobalErrorComponent with template and styles ([c9d0537](https://github.com/LeottaAlberto/BTime/commit/c9d053718a97452f8bda57f0e82da8afde87c0f9))
* **g-global-error:** add GlobalService for managing global error states and notifications ([2a2a268](https://github.com/LeottaAlberto/BTime/commit/2a2a26814c534f2c964708bf7e7b4055838563eb))
* **g-global-error:** implement structured error handling component with detailed error display ([da86659](https://github.com/LeottaAlberto/BTime/commit/da866595cd1f24d7eb9ef984f00318509c92934c))
* **g-hero-banner:** add GHeroBannerComponent with HTML, CSS, and unit tests ([e7b5760](https://github.com/LeottaAlberto/BTime/commit/e7b5760872f92abe4ad592132c6825c9902912b7))
* **g-hero-banner:** add HeroBannerRes interface for banner data structure ([70ac941](https://github.com/LeottaAlberto/BTime/commit/70ac941b6257475342619ada84f77f9b50ca0a90))
* **g-hero-banner:** enhance hero banner component with dynamic background and improved service integration ([6900a47](https://github.com/LeottaAlberto/BTime/commit/6900a47d6d2cbb2fbdfdadac3698aa85d16483e5))
* **g-hero-banner:** implement GHeroBannerComponent with layout and GHeroInfo integration ([e2ce054](https://github.com/LeottaAlberto/BTime/commit/e2ce054fbbfa22b500fb965c8b7e0ab21fe21457))
* **g-hero-banner:** integrate GHeroInfoComponent with dynamic data binding ([096cf25](https://github.com/LeottaAlberto/BTime/commit/096cf25ef0dd7b89cfa1cdd95b7c8c6429147e6f))
* **g-hero-info:** add GHeroInfoComponent with HTML, CSS, and unit tests ([830c290](https://github.com/LeottaAlberto/BTime/commit/830c290c450fa8f9206312c2a112401e0dc3a07f))
* **g-hero-info:** bind banner title and description to component inputs ([377d328](https://github.com/LeottaAlberto/BTime/commit/377d328309a3979237fa625e85092010b0e480a8))
* **g-hero-info:** implement GHeroInfoComponent with layout, filters, description, and actions ([017193e](https://github.com/LeottaAlberto/BTime/commit/017193ed8de1a53380760a6e4965cd9a7d46cc75))
* **g-login:** add routing to dashboard on successful login ([f269f6a](https://github.com/LeottaAlberto/BTime/commit/f269f6af19412a6b033ebaec8391d8423ed88605))
* **g-login:** integrate loading service to enhance login request handling ([e3a7d74](https://github.com/LeottaAlberto/BTime/commit/e3a7d7472c8f4392e94f9300f38011b805de95a1))
* **g-media-detail:** implement detailed media view with dynamic content and navigation ([3107ca6](https://github.com/LeottaAlberto/BTime/commit/3107ca66473cd6b67913257373cddfe44c2784a1))
* **g-media-row:** add GMediaRowComponent with HTML, CSS, and unit tests ([c51763a](https://github.com/LeottaAlberto/BTime/commit/c51763a2a6875e6b1c02eca201adedd9378c4a2b))
* **g-media-row:** enhance media row component to dynamically display items in horizontal and vertical layouts ([1ad8b98](https://github.com/LeottaAlberto/BTime/commit/1ad8b9862b03b1d7c22cbf5fdd2bd7feb913244a))
* **g-media-row:** implement GMediaRowComponent with layout and input properties ([742b701](https://github.com/LeottaAlberto/BTime/commit/742b701e1efa05465eb9717e2b14156b6b2ab9a2))
* **g-movies:** add GMovies component with HTML, CSS, and unit tests ([d00ea10](https://github.com/LeottaAlberto/BTime/commit/d00ea1028deffce4c21de258c41bc64daf3450b1))
* **g-movies:** add spacing after TV Series section ([913b63b](https://github.com/LeottaAlberto/BTime/commit/913b63bb8c3b2b4f8e7862021ed40676c6e9c34b))
* **g-movies:** implement GMoviesComponent with layout and child components ([3ab03bd](https://github.com/LeottaAlberto/BTime/commit/3ab03bdb006ac917c4ceda29add4ba1713e5d632))
* **g-movies:** implement OnInit lifecycle and inject DashboardService for movie banner loading ([046a668](https://github.com/LeottaAlberto/BTime/commit/046a668061609bb82aa0c7d5797d635ed693ec64))
* **g-movies:** update movie service integration and enhance media row data binding ([df26006](https://github.com/LeottaAlberto/BTime/commit/df260063bc956cf2e114764562f4239cd082f51e))
* **g-nav-item:** add GNavItemComponent with template, styles, and tests ([cf48ba8](https://github.com/LeottaAlberto/BTime/commit/cf48ba879fa35c8e85cd0171c8a3d9dbb4c47854))
* **g-nav-item:** implement GNavItemComponent with template and click functionality ([6919548](https://github.com/LeottaAlberto/BTime/commit/691954871186ffa4936ef6df74fc66db69e50f3f))
* **g-navbar:** add GNavbarComponent with template and styles ([37909ab](https://github.com/LeottaAlberto/BTime/commit/37909ab130a22d65e82ddf4961dbf5e0987d2d6f))
* **g-navbar:** enhance navbar with logout functionality and update layout ([603f6fa](https://github.com/LeottaAlberto/BTime/commit/603f6faa92ed520894812d7fc8cd2ad03cfecb83))
* **g-navbar:** enhance navigation item selection and routing functionality ([6f9e442](https://github.com/LeottaAlberto/BTime/commit/6f9e4422317a83acf287949faced94e92ab96019))
* **g-navbar:** enhance navigation with admin route and improve logout handling ([44d2aad](https://github.com/LeottaAlberto/BTime/commit/44d2aad02b3ac5db3daef506f5e1b2128f0868dc))
* **g-navbar:** implement GNavbarComponent with navigation items and user authentication display ([6807379](https://github.com/LeottaAlberto/BTime/commit/6807379ffc21971dadf1efc51f1883a28af63fe2))
* **g-navbar:** integrate AlertService for logout confirmation and test alert display ([5a4854b](https://github.com/LeottaAlberto/BTime/commit/5a4854bdf1c53213d8bd376d5d1d641101cfe0f0))
* **g-navbar:** remove unused g-show-toast component and refactor logout alert messages ([c8d9caa](https://github.com/LeottaAlberto/BTime/commit/c8d9caaf473a78727756b4645d9393e5e5d96770))
* **g-notification-bell:** add GNotificationBellComponent with HTML, CSS, and unit tests ([9deb338](https://github.com/LeottaAlberto/BTime/commit/9deb33848928812009bd27c190289dda98deb8b7))
* **g-notification-bell:** implement notification bell component with icon and alert indicator ([a506769](https://github.com/LeottaAlberto/BTime/commit/a5067698985ceaee822bb07de9419fde0e6e2607))
* **g-photos:** add GPhotos component with template, styles, and tests ([b009002](https://github.com/LeottaAlberto/BTime/commit/b00900252af4bdcaacdaab18dbc618fcd0f8fd5a))
* **g-pill:** add GPillComponent with HTML, CSS, and unit tests ([2a5519d](https://github.com/LeottaAlberto/BTime/commit/2a5519dd4c18c5e6662aea5070ed0edb62e70610))
* **g-poster-card:** add GPosterCardComponent with HTML, CSS, and unit tests ([19d859b](https://github.com/LeottaAlberto/BTime/commit/19d859b634f1194c58884aa378aeb9fca17bebc0))
* **g-poster-card:** implement GPosterCardComponent with dynamic background and season information ([60f3530](https://github.com/LeottaAlberto/BTime/commit/60f3530fd9a71183d538232fd22bd2053327f242))
* **g-poster-card:** implement navigation on click and inject Router ([c760b7a](https://github.com/LeottaAlberto/BTime/commit/c760b7a173d6c54c015acc74dae43b4dfc0c53e6))
* **g-poster-card:** update icon handling and enhance display logic ([5a04b54](https://github.com/LeottaAlberto/BTime/commit/5a04b54112a64e06b7a436f4e3618fe7ee3d2d96))
* **g-resume-card:** add GResumeCardComponent with HTML, CSS, and unit tests ([714a0aa](https://github.com/LeottaAlberto/BTime/commit/714a0aabd5437e495e310d56d4cb3a7ca818cdd1))
* **g-resume-card:** enhance icon handling and improve progress display ([942ab8f](https://github.com/LeottaAlberto/BTime/commit/942ab8f625f461eaad3be1464e479cd7e899daa1))
* **g-resume-card:** implement GResumeCardComponent with HTML structure and input properties ([87dc30d](https://github.com/LeottaAlberto/BTime/commit/87dc30dae1d1de6d22e3959eb81c89b9d37cd7ec))
* **g-search-input:** add GSearchInputComponent with HTML, CSS, and unit tests ([643b2d5](https://github.com/LeottaAlberto/BTime/commit/643b2d5b1d0b18ccfd69b47db734d8b48a77659b))
* **g-search-input:** implement search input component with styling ([f1a63fc](https://github.com/LeottaAlberto/BTime/commit/f1a63fca8e247118df168739e5460046e6a45700))
* **g-show-alert:** add GShowAlertComponent with template, styles, and tests ([b9d6d83](https://github.com/LeottaAlberto/BTime/commit/b9d6d8346b3ae133b69602513dfb52cccce89fff))
* **g-show-alert:** implement GShowAlertComponent with alert display and progress bar animation ([9d82046](https://github.com/LeottaAlberto/BTime/commit/9d82046b1f9ae96193727f19f42471d0ff536c21))
* **g-show-alert:** integrate GShowAlertComponent into app layout ([b45e369](https://github.com/LeottaAlberto/BTime/commit/b45e369df338f78b44500a152e66bd141cd327f9))
* **g-show-alert:** refactor GShowAlertComponent to improve alert display and animation duration ([a664b8b](https://github.com/LeottaAlberto/BTime/commit/a664b8b26e54f73ebb503c2755e72eaa41bfe68f))
* **g-show-message:** add GShowMessageComponent with template, styles, and tests ([0cc420d](https://github.com/LeottaAlberto/BTime/commit/0cc420dece198f8d8a13902d6e700930d62ec24c))
* **g-show-message:** implement GShowMessageComponent with message display and response handling ([45aadf6](https://github.com/LeottaAlberto/BTime/commit/45aadf664200ccefe5692a1f6647edeee8a73134))
* **g-show-toast:** implement GShowToastComponent for toast notifications. Change g-show-alert to g-show-toast ([294f682](https://github.com/LeottaAlberto/BTime/commit/294f682c36e27110a987ca427da7b98951bf9f42))
* **g-tag:** add GTagComponent with HTML, CSS, and unit tests ([94900de](https://github.com/LeottaAlberto/BTime/commit/94900de1a00b085d15330eea672acac83ae0d341))
* **g-top-nav-bar:** add GTopNavBarComponent with HTML, CSS, and unit tests ([05c84b8](https://github.com/LeottaAlberto/BTime/commit/05c84b80212c72128d98b0414d2bc43401ebd0c1))
* **g-top-nav-bar:** implement GTopNavBarComponent with search input, filters, and notification bell ([d117cfa](https://github.com/LeottaAlberto/BTime/commit/d117cfac3bbf7c30ef1552484e6b3306a3f891a9))
* **global-error:** add GlobalErrorOption interface for structured error handling ([a1b67ba](https://github.com/LeottaAlberto/BTime/commit/a1b67ba9a3b284adefc49e5800168de4614eaadc))
* **GLoginComponent:** add component files including HTML, CSS, and spec ([eb0dac5](https://github.com/LeottaAlberto/BTime/commit/eb0dac55e4133f4245e564441b351fa4109f1305))
* **GLoginComponent:** enhance login form with email input and validation logic ([60a5933](https://github.com/LeottaAlberto/BTime/commit/60a59333cd2ae83a66415cdfd179e67b229af469))
* **guest-guard:** add guest guard to redirect logged-in users to dashboard ([41baed8](https://github.com/LeottaAlberto/BTime/commit/41baed8afdd4967bd06b8bf78cf94586e9d1a239))
* **health-check:** add health check endpoint to verify server and database connectivity ([783019b](https://github.com/LeottaAlberto/BTime/commit/783019b554826f08ecbf0cf0182904491880a262))
* implement GetSeriesDetail method to fetch detailed series information by ID ([40e7768](https://github.com/LeottaAlberto/BTime/commit/40e77688ca543faa6d21def59781494a7e2fb748))
* implement GWatchPlayerComponent with video playback functionality ([d51fa3a](https://github.com/LeottaAlberto/BTime/commit/d51fa3aac2c872258760dcdadef8941804c66a7c))
* implement QR code login flow for TV clients with authorization component ([09e69e5](https://github.com/LeottaAlberto/BTime/commit/09e69e5fa24e3651a424a94d0d2b14851efe6af0))
* implement QR login service and related functionality ([7d641b0](https://github.com/LeottaAlberto/BTime/commit/7d641b04c370c4f8cb680546e606acf35ff795bf))
* improve keyboard navigation handling in GDashboardComponent ([e071637](https://github.com/LeottaAlberto/BTime/commit/e0716370e0bd3ea3505c67e53cff059af37395a6))
* **interfaces:** update login request and response interfaces for consistency in casing ([50fcc22](https://github.com/LeottaAlberto/BTime/commit/50fcc22c6614767714f08260063cc5a65489bdd0))
* **launchSettings:** add https-no-browser profile for development environment ([792de86](https://github.com/LeottaAlberto/BTime/commit/792de86f6da253026085825b87a51bf94a2b8d2e))
* **loading-screen:** add GLoadingScreenComponent with HTML, CSS, and tests ([07f6d32](https://github.com/LeottaAlberto/BTime/commit/07f6d32ae67303a6b80161a6942524bf1544f447))
* **loading-screen:** implement loading screen component with dynamic visibility and loading indicator ([ef4e280](https://github.com/LeottaAlberto/BTime/commit/ef4e280ab94549768b19e0157499dcfced40ba3b))
* **loading-service:** implement LoadingService for managing loading state with dynamic visibility ([432f2f4](https://github.com/LeottaAlberto/BTime/commit/432f2f482d4ce10f739fd536b550b0b586303aba))
* **login:** enhance login process to include device information and IP address ([986ace5](https://github.com/LeottaAlberto/BTime/commit/986ace5c178c733f6fb8ba04f9b57c301f16c7f0))
* mount appsettings.Production.json in Docker for configuration ([6b09a40](https://github.com/LeottaAlberto/BTime/commit/6b09a40c846fd9b80b7130a3b012ca7c661729e2))
* **movies:** add CreatedAt property to MoviesM entity for tracking creation time ([04d0a32](https://github.com/LeottaAlberto/BTime/commit/04d0a32f670cda83031c9e441c8b18cdfb7e6100))
* **movies:** add CreatedAt timestamp with default value to MoviesM entity ([dce7cff](https://github.com/LeottaAlberto/BTime/commit/dce7cff041665cbfb25fe26834b8b5076f999d08))
* **movies:** add GetWatchingMovies endpoint for tracking in-progress media ([f8eda8e](https://github.com/LeottaAlberto/BTime/commit/f8eda8ef7bf3c52bd736437aad3f38f44d77f0a9))
* **movies:** add HeroBannerRes interface for hero banner representation ([4a43afa](https://github.com/LeottaAlberto/BTime/commit/4a43afa5e3a92eab297b215aca763744548e4f66))
* **movies:** add IWatchingMovies interface for tracking continue watching status ([a91d944](https://github.com/LeottaAlberto/BTime/commit/a91d9440d23796e80391e386a8bb240764cbf33e))
* **movies:** add MovieCardRes class for movie card representation ([425a445](https://github.com/LeottaAlberto/BTime/commit/425a4453ef4e12cfbf0a4a9e4101cb4548d42f7d))
* **movies:** add SeriesCard interface for series representation ([c56149f](https://github.com/LeottaAlberto/BTime/commit/c56149fc0b29588de4cc3a24d567b52c2b804d43))
* **movies:** add SeriesCardRes class for series representation ([cbb2fe2](https://github.com/LeottaAlberto/BTime/commit/cbb2fe2243af3c9fa773959c6f2e2cd8713cf6ef))
* **movies:** add WatchingMovies interface for tracking viewing progress ([79b2fd2](https://github.com/LeottaAlberto/BTime/commit/79b2fd21777a7b1c0aa2c08ad872214d471f55e2))
* **movies:** add WatchingMoviesRes DTO for tracking in-progress media ([bfc7edb](https://github.com/LeottaAlberto/BTime/commit/bfc7edb8493fa50d34b030a02d748b2e3c1184a5))
* **movies:** create HeroBannerRes class for hero banner data structure ([1a7ec6d](https://github.com/LeottaAlberto/BTime/commit/1a7ec6d3a41961038a6b880adabfaf4049ce81b8))
* **movies:** create MovieCard interface for movie representation ([7af0b6e](https://github.com/LeottaAlberto/BTime/commit/7af0b6ee21449a3ef10e0f4c6af01ee82a8ee7fd))
* **movies:** implement MovieController with GetHeroBanner endpoint for dynamic hero banner data ([ffcfe4d](https://github.com/LeottaAlberto/BTime/commit/ffcfe4d3c0a937d770c9fd3b197bf5fdabb6b695))
* **movies:** implement MovieService for managing movie data and state ([128d0e0](https://github.com/LeottaAlberto/BTime/commit/128d0e0d6f4ea8e8f425d940d46d64e343b3f352))
* **navbar:** refactor navbar layout and enhance user profile display ([199bd1a](https://github.com/LeottaAlberto/BTime/commit/199bd1ab94479ed012e4a5220d4344da6b2ff61a))
* **package.json:** standardize dependency versioning by removing caret symbols ([5dc015b](https://github.com/LeottaAlberto/BTime/commit/5dc015be307e3f53baa29b56b3061abe5d29f6c3))
* **Program:** init program.cs ([80e9a96](https://github.com/LeottaAlberto/BTime/commit/80e9a968e366efc60c9701d18c6da2cc36c0a9ce))
* remove obsolete configuration files for VSCode ([ad18689](https://github.com/LeottaAlberto/BTime/commit/ad1868903b98a1784ee96b57fcbf3370c469cdf8))
* **routes:** add admin route with adminGuard for access control ([b570aca](https://github.com/LeottaAlberto/BTime/commit/b570aca689c9bdf155803a106b33e3d24e712825))
* **routes:** define application routes for login and dashboard components ([dc38fb9](https://github.com/LeottaAlberto/BTime/commit/dc38fb938a9f1a82b6f84eb2a0340161eb10d8f4))
* **server:** increase upload size limit to 10 GB and add Admin role policy ([97a510b](https://github.com/LeottaAlberto/BTime/commit/97a510bfe792e5d924cff06685b1fa5544134901))
* **status-type:** add StatusType enum for status categorization ([880955d](https://github.com/LeottaAlberto/BTime/commit/880955dcb926ac2ba0f43138a6bfe4cbeb45fae7))
* **style.css:** add primeicons import ([d1c382c](https://github.com/LeottaAlberto/BTime/commit/d1c382c02f120dda047b1667f22cb6a96314603d))
* **tsconfig:** update rootDir in test configuration for clarity ([c4fcc7b](https://github.com/LeottaAlberto/BTime/commit/c4fcc7b9c4091a3a65ddbe87e3a6b76fd3767bdc))
* update .gitignore to include additional environment and backup files ([07d0c44](https://github.com/LeottaAlberto/BTime/commit/07d0c44407e72fa5d498d76c9cea7242cd6cd097))
* update docker-compose and environment files for API configuration ([872429e](https://github.com/LeottaAlberto/BTime/commit/872429e659f3fea9101051bb0935ea45ccdb85d6))
* update environment configurations and enhance login error handling ([f3da305](https://github.com/LeottaAlberto/BTime/commit/f3da3058b1f1a7d7265ef0aaaa210b55f06b5e84))
* User name corrected to Users ([9ceb0c8](https://github.com/LeottaAlberto/BTime/commit/9ceb0c8f7d16ab9267298d684c94b31147c46a37))
* **UserDeviceActive:** added new table ([dcf8b58](https://github.com/LeottaAlberto/BTime/commit/dcf8b58f3b5b72412e8f77d24527131d8b7ce9dd))


### Bug Fixes

* **app.html:** update main class to include text color for better readability ([df9cb2d](https://github.com/LeottaAlberto/BTime/commit/df9cb2d9324d62075d36b2ecd85d53a4c7412617))
* **auth-interceptor:** update authorization header to use refreshed JWT token ([cd377a4](https://github.com/LeottaAlberto/BTime/commit/cd377a41c3a2d2f46ec086b75544f07d0d1185d0))
* **auth:** enhance token validation and refresh token handling in login process ([481350e](https://github.com/LeottaAlberto/BTime/commit/481350e1601de1784ab2bc952d87d5fa26b33a05))
* **auth:** update login and refresh token API endpoints to remove redundant 'api' prefix ([03855d3](https://github.com/LeottaAlberto/BTime/commit/03855d3ac0220299620ec1f9314e4775717038f2))
* correct import path for DashboardService in GDashOverviewComponent ([a4ef877](https://github.com/LeottaAlberto/BTime/commit/a4ef8771ae003d26e8f8c76fb6dfeb4eb0b09760))
* **dashboard:** update dashboard menu API endpoint to use environment variable for URL ([ccdbfeb](https://github.com/LeottaAlberto/BTime/commit/ccdbfeb451186a36784ea546b9c0b4aab23d02a8))
* **dashboard:** update environment import to use the correct configuration file ([f1016da](https://github.com/LeottaAlberto/BTime/commit/f1016da6c066882e698fd458a2c9f83024bae602))
* **dashItem.interface:** ensure route property is defined in DashItem interface ([4d47f2e](https://github.com/LeottaAlberto/BTime/commit/4d47f2ed6b1301e61e38094d312cbd60e7ecbba8))
* **database:** update Rating column precision in AppDbContext ([5443e80](https://github.com/LeottaAlberto/BTime/commit/5443e8089c9c68dd5f2c0c37ae416b8e90865ceb))
* **g-dash-card:** implement onClick method in GDashCardComponent ([f581c65](https://github.com/LeottaAlberto/BTime/commit/f581c65301a5ba3d6160be00a457b25acae2cadf))
* **g-movies:** correct selector name in GMovies component ([0327f17](https://github.com/LeottaAlberto/BTime/commit/0327f175deefc4d2cf19afcac131ffc3cbe51e71))
* **g-movies:** remove max-width constraint from main container ([c126210](https://github.com/LeottaAlberto/BTime/commit/c1262101ab32c69a585780ef0f964726fd47d06b))
* **global-service:** correct import path for GlobalErrorOption interface ([87cb10b](https://github.com/LeottaAlberto/BTime/commit/87cb10b8282350cda2764ac5dcd840939ceb23bf))
* **launchSettings:** enable browser launch and set launch URL to swagger ([d482289](https://github.com/LeottaAlberto/BTime/commit/d482289a9c470fc582dea3bec015456f3d27ea63))
* **package.json:** add missing jwt-decode dependency ([153ebf3](https://github.com/LeottaAlberto/BTime/commit/153ebf3aa9aa30419758fec976ebfedc092a8704))
* **package.json:** update start script to enable hot module replacement ([d482289](https://github.com/LeottaAlberto/BTime/commit/d482289a9c470fc582dea3bec015456f3d27ea63))
