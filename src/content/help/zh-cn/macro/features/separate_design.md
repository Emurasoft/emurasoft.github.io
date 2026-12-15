# EmEditor 中宏的模块化设计 (功能)

EmEditor 中的宏是独立于 EmEditor 之外的模块，它是作为动态链接库 (DLL) 文件实现的。为了节省系统资源，DLL 仅在首次运行宏时被加载。
