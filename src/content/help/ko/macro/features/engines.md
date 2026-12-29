# JScript와 V8 (기능) {{win}}

EmEditor for Windows는 JavaScript 매크로를 두 가지 엔진 중 하나로 실행합니다. 기본 엔진은 JScript이며, V8을 선택할 수도 있습니다. EmEditor for Mac은 자체 JavaScript 엔진을 사용하며, `#language = "V8"`을 지정한 매크로는 실행하지 않습니다. [Mac의 매크로](../../howto/mac/mac_macros)를 참조하십시오.

## 사용할 엔진

| | JScript | V8 |
| --- | --- | --- |
| 언어 | Internet Explorer 8의 JavaScript(JScript 5.8) | 최신 웹 브라우저의 JavaScript |
| `let`, `const`, `=>`, 템플릿 리터럴, `class`, `async` | 사용 불가 | 사용 가능 |
| `map`, `filter`, `trim`, `Promise` | 사용 불가 | 사용 가능 |
| `Scripting.FileSystemObject`와 같은 Windows 개체를 위한 `ActiveXObject` | 사용 가능 | 사용 불가 |
| `fetch` | 사용 불가 | 사용 가능 |
| [비동기](../directive/async) 실행 | 가능 | 불가 |
| 대/소문자 | `redraw`와 같이 EmEditor의 이름을 잘못 써도 작동하는 경우가 많음 | `Redraw`와 같이 정확하게 써야 함 |
| 필요한 프로그램 | 없음 | Microsoft Edge WebView2 |

- 매크로에서 `ActiveXObject`로 파일이나 다른 Windows 개체를 사용하면 JScript를 사용하십시오.
- 그 밖의 경우에는 V8을 사용하십시오. 웹 페이지나 AI에서 최신 JavaScript 코드를 복사해 올 때 특히 유용합니다.

WebView2를 사용할 수 없으면 EmEditor는 매크로를 JScript로 실행합니다.

## 엔진을 지정하려면

매크로의 첫 번째 줄에 엔진을 지정합니다.

```javascript
#language = "V8"
```

또는

```javascript
#language = "JScript"
```

이 줄이 없는 매크로는 **매크로 사용자 지정**의 [**옵션** 페이지](../../dlg/macro_customize/options/index)에 있는 **JavaScript 엔진으로 V8 사용**에서 선택한 엔진으로 실행됩니다. 매크로를 다른 사람에게 줄 때는 이 줄을 항상 쓰십시오. 그 사람의 설정이 다를 수 있기 때문입니다.

## V8 사용 시 참고 사항

- **EmEditor의 이름.** V8 매크로에서는 `status`, `Top`, `Width`, `document`, `editor`와 같은 [`Window` 개체](../window/index)의 이름을 변수 이름이나 따옴표 없는 키로 사용할 수 없습니다. `{ status: 1 }` 대신 `{ "status": 1 }`이라고 쓰십시오.
- **백틱 안의 텍스트.** 이러한 이름을 백틱 사이에 일반 텍스트로 쓰지 마십시오. `` `the document` ``라고 쓰면 단어가 `__ee.document`로 바뀝니다. 이러한 텍스트에는 따옴표를 사용하십시오. `` `${document.Name}` ``과 같은 식은 올바르게 작동합니다.
- **구문 오류.** V8 매크로가 아무 작업도 하지 않고 메시지도 나타나지 않으면 구문에 잘못이 있는지 확인하십시오. 예를 들어 괄호가 빠졌거나 위의 이름 중 하나를 사용했을 수 있습니다.
- **컬렉션.** `for...of`는 `editor.Documents`와 같은 EmEditor의 컬렉션에서 작동하지 않습니다. `Count`와 `Item`을 사용하거나 `Enumerator` 개체를 사용하십시오.
- **비동기 코드.** 매크로는 마지막 줄을 실행하면 `await`나 `setTimeout`을 기다리지 않고 종료됩니다. 기다리게 하려면 [`KeepRunning` 속성](../shell/keep_running)을 `true`로 설정하십시오.

## 참조

- [\#language 지시문 (스크립트 지시문)](../directive/language)
- [웹에서 데이터 가져오기 (튜토리얼)](../tutorial/tutorial_fetch)
- [Windows 스크립트 호스트 (기능)](windows_scripting_host)
- [VBScript 매크로를 JavaScript로 변경 (튜토리얼)](../tutorial/tutorial_vbscript)
