# 이전 플러그 인 업데이트 (튜토리얼)

이전 버전의 EmEditor용 플러그 인은 몇 군데만 변경하면 되는 경우가 많습니다. {{win}}

## x64용으로 빌드하려면

Windows용 EmEditor는 버전 25.2부터 64비트 버전으로만 제공되며, 32비트 플러그 인을 로드할 수 없습니다. 소스 코드가 없으면 플러그 인의 작성자에게 64비트 버전을 요청하십시오.

1. 현재 버전의 Visual Studio에서 프로젝트를 열고, Visual Studio가 프로젝트를 업데이트하도록 합니다.
2. [플러그 인 라이브러리](https://github.com/Emurasoft/emeditor-plugin-library)에서 현재의 `plugin.h`, `etlframe.h`, `exports.def` 파일을 프로젝트에 복사합니다.
3. **구성 관리자**에서 **x64** 플랫폼을 추가합니다.
4. 프로젝트의 설정을 [첫 번째 페이지](first_plugin)의 설정과 비교합니다.
5. 플러그 인을 빌드하고 오류를 수정합니다.

## 오류와 수정 방법

| 컴파일러의 메시지 | 수정 방법 |
| --- | --- |
| C2664: `POINT *`에서 `POINT_PTR *`(으)로 변환할 수 없습니다. | 텍스트의 위치에는 [`POINT_PTR`](../structure/point_ptr)을 사용합니다. |
| C2664: `SIZE *`에서 `SIZE_PTR *`(으)로 변환할 수 없습니다. | [`SIZE_PTR`](../structure/size_ptr)을 사용합니다. |
| C2039: `cb`: `_GET_LINE_INFO`의 멤버가 아닙니다. | `cch`를 사용합니다. 버퍼의 크기를 문자 수로 나타낸 값입니다. |
| C2065: `EVENT_LANGUAGE`: 선언되지 않은 식별자입니다. | `EVENT_UI_CHANGED`를 사용합니다. |
| C2065: `LFI_USE_TEMP_FILE`: 선언되지 않은 식별자입니다. | `LFI_USE_DISK_MODE`를 사용합니다. |
| C2065: `GWL_USERDATA`: 선언되지 않은 식별자입니다. | `GetWindowLongPtr`, `SetWindowLongPtr`, `GWLP_USERDATA`를 사용합니다. |
| C2039: `UserMessage`: `CMyFrame`의 멤버가 아닙니다. | 클래스에 이 함수를 추가합니다. `UseDroppedFiles`, `DisableAutoComplete`, `PreTranslateMessage`도 마찬가지입니다. 클래스에 있어야 하는 모든 함수는 [프레임워크 함수](../framework/index)에 있습니다. |
| C2039: `_USE_CUSTOM_BAR`: `CMyFrame`의 멤버가 아닙니다. | `enum`에 이 상수를 추가합니다. [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오. |
| C3861: `Editor_Insert`: 식별자를 찾을 수 없습니다. | 이름 끝에 `W`가 있는 함수를 사용합니다. 여기서는 `Editor_InsertW`입니다. |

## 무시하면 안 되는 경고

| 경고 | 의미 |
| --- | --- |
| C4244, C4267 | 줄 수를 `int`에 넣는 경우처럼 64비트 숫자를 32비트 변수에 넣고 있습니다. `UINT_PTR` 또는 `LONG_PTR`을 사용합니다. |
| C4302, C4311, C4312 | 포인터나 핸들을 32비트 변수에 넣고 있습니다. 플러그 인이 비정상적으로 종료됩니다. `LONG_PTR`을 사용합니다. |

## 새 함수를 사용하려면

- 텍스트는 유니코드입니다. 이름이 `W`로 끝나는 함수를 사용하고, `TCHAR` 대신 `WCHAR`를 사용하십시오.
- `Editor_FindReplace`는 이전의 여러 함수를 대신하며, 일치하는 문자열의 수를 반환합니다.
- `EI_GET_BAR_TEXT_COLOR` 등의 명령을 사용하면 창의 색을 테마에 맞출 수 있습니다. [어두운 모드와 고해상도 (튜토리얼)](dark_mode)을 참조하십시오.
- 버전마다 추가된 함수의 목록은 [버전별 새 함수](../versions)에 있습니다.

## 참조

- [첫 번째 플러그 인 (튜토리얼)](first_plugin)
- [플러그 인이 작동하지 않으면 (튜토리얼)](troubleshoot)
- [플러그 인 공유 (튜토리얼)](share)
