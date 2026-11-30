import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData();

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Edit the title, description and text at once', async () => {
  const newArticle = generateNewArticleData();

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current title', async () => {
    await editArticlePage.assertTitleFieldHasValue(article.title);
  });

  await test.step('Enter the new title', async () => {
    await editArticlePage.fillTitleField(newArticle.title);
  });

  await test.step('Enter the new description', async () => {
    await editArticlePage.fillDescriptionField(newArticle.description);
  });

  await test.step('Enter the new text', async () => {
    await editArticlePage.fillTextField(newArticle.text);
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Reload the article page', async () => {
    await viewArticlePage.reloadArticlePage();
  });

  await test.step('Check the article has the new title', async () => {
    await viewArticlePage.assertArticleTitleIsVisible(newArticle.title);
  });

  await test.step('Check the article has the new text', async () => {
    await viewArticlePage.assertArticleTextIsVisible(newArticle.text);
  });

  await test.step('Open the edit article form again', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the new description', async () => {
    await editArticlePage.assertDescriptionFieldHasValue(
      newArticle.description,
    );
  });
});
