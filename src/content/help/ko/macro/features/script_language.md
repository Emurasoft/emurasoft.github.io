# JavaScript 또는 VBScript 지원 (기능)

EmEditor는 매크로 언어로 JavaScript 또는 VBScript를 사용하므로 HTML이나 Windows 스크립팅에 익숙한 사용자는 어렵지 않게 매크로를 작성할 수 있습니다. 스크립트 언어에 익숙하지 않은 사용자를 위해 EmEditor는 키 입력을 기록할 수 있으며, 기록한 내용은 매크로 파일로 저장하여 다른 상황에서도 쉽게 불러올 수 있습니다. JavaScript 또는 VBScript를 사용하면 코드의 문제도 쉽게 해결할 수 있습니다. 예를 들어 JavaScript에서는 다음 문을 사용하여 오류를 처리할 수 있습니다.

try { ... } catch(e) { ... }

파일 열기 실패와 같은 오류가 발생해도 try-catch 문을 사용하면 스크립트가 강제로 종료되지 않고 계속 실행됩니다.

새 매크로에는 JavaScript를 사용하는 것이 좋습니다. Microsoft는 VBScript를 더 이상 사용하지 않도록 지정했으며 이후 버전의 Windows에서 제거할 예정입니다. 또한 VBScript 매크로는 Mac에서 실행되지 않습니다.
