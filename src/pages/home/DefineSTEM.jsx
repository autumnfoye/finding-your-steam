export default function Define(){
    return (
        <>
        <div class="steamsection">
            {/* id is # | class is . */}
            <h3 id="steamheader">What is STEAM?</h3>
            <div class="steamcard">
                <div class="science">
                    <details>
                        <summary>S</summary>
                        <p>Science</p>
                        <p>Do you remember leanring about "chemicals, clouds, whatever"? That is what science is! This field in STEM focuses..."</p>
                    </details>
                </div>
                <div class="tech">
                    <details>
                        <summary>T</summary>
                        <p>Technology</p>
                        <p>Have you ever used a computer before or wondered how the the wifi connects to your devices? That is technology! It focus on...</p>
                    </details>
                </div>
                <div class="engineer">
                    <details>
                        <summary>E</summary>
                        <p>Engineering</p>
                        <p>Do you like building something from scratch? Or doing something wih your hands? Engineering is...</p>
                    </details>
                </div>
                <div class="art">
                    <details>
                        <summary>A</summary>
                        <p>Art</p>
                        <p>Are you a creative person? Do you like to paint, draw, or use other resources to make something new? Art is...</p>
                    </details>
                </div>
                <div class="math">
                    <details>
                        <summary>M</summary>
                        <p>Math</p>
                        <p>Do you like to learn concepts and solve puzzles? Are you good with solving problems with variabls? Math is...</p>
                    </details>
                </div>
            </div>
        </div>
        </>
    )
}