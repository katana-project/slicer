Protobuf definitions taken from JetBrains/kotlin, revision [cf7647a](https://github.com/JetBrains/kotlin/tree/cf7647a470bc9e986a9e760308641f9c89026c9b).
Renamed `Class#constructor` to `Class#_constructor` to avoid conflict with the `constructor` keyword in JS - protobufjs does not handle this.
