import {config} from "dotenv"
import { ChatOpenRouter } from "@langchain/openrouter";
import {PromptTemplate} from "@langchain/core/prompts";

config();

const model = new ChatOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    model: "gpt-4o-mini",
});


const promptTemplate = PromptTemplate.fromTemplate(`
    explain {topic} in very simple way like ELI5,
    make sure to iclude the core concepts and avoid unnecessary jargons.make the answer as concise as possible.`
);



const chain = promptTemplate.pipe(model)

chain.invoke({topic:"express"}).then((response)=>{
    console.log(response);
})  