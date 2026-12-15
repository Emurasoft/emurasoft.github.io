# 기능

EmEditor Professional에서는 JavaScript 또는 VBScript를 사용하여 기능이 풍부한 매크로를 만들 수 있습니다. 매크로의 기능은 다음과 같습니다.

```{toctree}
:maxdepth: 1
can_script_all
keystroke_mouse
macro_ide
script_language
separate_design
windows_scripting_host
```

## 참고

새 매크로에는 JavaScript를 사용하는 것이 좋습니다. Microsoft는 VBScript를 더 이상 사용하지 않도록 지정했으며 이후 버전의 Windows에서 제거할 예정입니다. 또한 VBScript 매크로는 Mac에서 실행되지 않습니다.

최신 JavaScript/ECMAScript의 여러 새로운 메서드를 활용하려면 V8 엔진을 선택하십시오. V8을 활성화하려면 **매크로 사용자 지정** 대화 상자의 [**옵션** 페이지](../../dlg/macro_customize/options/index)에서 **JavaScript 엔진으로 V8 사용** 체크 박스를 선택하거나, 매크로의 시작 부분에 **[#language](../directive/language) = "V8"** 코드를 삽입하십시오.

V8을 선택하지 않으면 EmEditor 매크로는 Internet Explorer 8.0에 해당하는 JScript 5.8에서 실행됩니다. 즉, JScript 5.8 이후에 도입된 메서드는 EmEditor 매크로에서 지원되지 않습니다. 사용하려는 메서드가 버전 요구 사항과 호환되는지 확인하십시오.
