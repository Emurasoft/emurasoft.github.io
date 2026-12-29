# 오류 찾기 및 처리 (튜토리얼)

## 매크로가 오류로 중지되면

EmEditor는 오류의 원인, 줄, 파일이 있는 메시지를 표시합니다. **편집**을 클릭하면 매크로가 열리고 해당 줄로 이동합니다.

| 메시지 | 일반적인 원인 |
| --- | --- |
| "개체가 이 속성 또는 메서드를 지원하지 않습니다." | 이름이 올바르지 않거나, JScript에 없는 JavaScript의 새 메서드를 사용했습니다. |
| "구문 오류입니다." 또는 "';'가 필요합니다." | 괄호나 따옴표가 빠졌거나, `#language = "V8"` 없이 `let` 또는 `=>`를 사용했습니다. |
| "Unexpected token", "Unexpected end of input" 또는 "missing ) after argument list" (V8) | 괄호, 중괄호 또는 따옴표가 빠졌거나 너무 많습니다. |
| "...이(가) 정의되지 않았습니다." 또는 "... is not defined" | 값이 없는 변수를 읽었습니다. 대문자와 소문자는 구별됩니다. |

버전 26.5.3 이하에서는 구문에 잘못이 있는 V8 매크로가 메시지 없이 종료됩니다. [JScript와 V8 (기능)](../features/engines)을 참조하십시오.

## 오류가 발생해도 계속하려면

`try`와 `catch`를 사용하면 매크로가 중지되지 않습니다.

```javascript
try {
	str = document.GetCell( 1, 1, eeCellIncludeNone );
	alert( str );
}
catch( e ) {
	alert( "오류: " + e.message );
}
```

이 예시에서는 문서가 CSV 모드가 아니면 오류가 발생합니다.

## 오류를 방지하려면

매크로가 작업을 시작하기 전에 상태를 확인합니다.

```javascript
if( document.ReadOnly ) {
	alert( "이 문서는 읽기 전용입니다." );
	Quit();
}
```

[`Quit` 메서드](../window/quit)는 매크로를 종료합니다.

## 매크로의 동작을 확인하려면

출력 모음에 값을 씁니다.

```javascript
OutputBar.Visible = true;
OutputBar.writeln( "줄 수: " + document.GetLines() );
```

## 매크로가 끝나지 않으면

**매크로** 메뉴에서 [**중지**](../../cmd/macros/macro_stop)를 선택합니다. 대부분은 끝나지 않는 루프가 원인입니다. 루프를 끝내는 값이 루프 안에서 바뀌는지 확인하십시오.
