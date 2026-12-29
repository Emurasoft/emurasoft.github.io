# 샘플 플러그 인

Emurasoft는 여러 플러그 인의 소스 코드를 GitHub에 공개하고 있습니다. 샘플의 라이선스는 MIT 라이선스이므로 직접 만드는 플러그 인에 코드를 사용할 수 있습니다. {{win}}

## 어떤 샘플을 읽어야 하나요?

| 샘플 | 플러그 인의 기능 | 배울 수 있는 것 |
| --- | --- | --- |
| [HelloWorld](https://github.com/Emurasoft/HelloWorld) | 텍스트를 삽입합니다. | 프레임워크를 사용하는 가장 작은 프로젝트 |
| [OpenDocuments](https://github.com/Emurasoft/OpenDocuments) | 열려 있는 문서의 목록을 모음에 표시합니다. | 목록 보기, 아이콘, 바로 가기 메뉴가 있는 사용자 지정 모음 |
| [Search](https://github.com/Emurasoft/Search) | 문서에서 일치하는 문자열을 모두 찾아 모음에 목록으로 표시합니다. | 정규식으로 검색하고, 이벤트가 발생할 때 결과를 업데이트하는 방법 |
| [WordCount](https://github.com/Emurasoft/WordCount) | 문자, 단어, 줄 및 정규식과 일치하는 문자열의 수를 셉니다. | 사용자 지정 모음의 목록 보기와 설정용 대화 상자 |
| [CharacterCount](https://github.com/Emurasoft/CharacterCount) | 문자 수를 셉니다. | 설정 및 GoogleTest를 사용한 테스트 |
| [HTMLBar](https://github.com/Emurasoft/HTMLBar) | HTML 태그를 삽입하는 도구 모음을 추가합니다. | 사용자 지정이 가능한 도구 모음 |

일부 샘플은 이 사이트의 튜토리얼보다 오래되었습니다. 샘플과 튜토리얼에서 같은 작업을 다른 방법으로 하는 경우에는 튜토리얼의 방법을 사용하십시오.

## 샘플을 빌드하려면

1. **C++를 사용한 데스크톱 개발** 워크로드와 함께 Visual Studio를 설치합니다.
2. 리포지토리를 다운로드하고 솔루션 파일(`.sln`)을 엽니다. 라이브러리의 폴더가 비어 있으면 `git submodule update --init --recursive`를 실행합니다.
3. Visual Studio가 이전 버전의 도구를 찾을 수 없으면 **프로젝트** 메뉴에서 **솔루션 대상 변경**을 선택합니다.
4. **x64** 플랫폼을 선택하고 솔루션을 빌드합니다.
5. [**플러그 인 사용자 지정**](../cmd/tools/customize_plug_ins)에서 DLL 파일을 추가합니다.

## 직접 프로젝트를 만들려면

큰 샘플부터 시작하지 마십시오. [첫 번째 플러그 인 (튜토리얼)](tutorial/first_plugin)의 프로젝트를 만들고, 필요한 부분만 샘플에서 복사하십시오.

플러그 인을 공개하려면 [플러그 인 공유 (튜토리얼)](tutorial/share)을 참조하십시오.

## 참조

- [플러그 인 튜토리얼](tutorial/index)
- [EmEditor 플러그 인을 만드는 방법](https://github.com/Emurasoft/tutorial)
- [플러그 인 라이브러리 파일](https://github.com/Emurasoft/emeditor-plugin-library)
- [플러그 인에 대해 자주 묻는 질문](faq)
- [유용한 짧은 플러그 인 (튜토리얼)](tutorial/recipes)
